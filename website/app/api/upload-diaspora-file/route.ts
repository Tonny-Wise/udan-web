import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Allowed MIME types for file validation
const ALLOWED_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "text/csv",
];

// File extension mapping to MIME types (for additional validation)
const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".csv"];

// Maximum file size: 10MB
const MAX_FILE_SIZE = 10485760; // 10 * 1024 * 1024

function validateFileType(file: File): boolean {
  return ALLOWED_MIME_TYPES.includes(file.type);
}

function validateFileExtension(fileName: string): boolean {
  const ext = fileName.substring(fileName.lastIndexOf(".")).toLowerCase();
  return ALLOWED_EXTENSIONS.includes(ext);
}

function validateFileSize(file: File): boolean {
  return file.size <= MAX_FILE_SIZE;
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    const type = formData.get("type") as string;
    const email = formData.get("email") as string;

    if (!file || !type || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Validate file type
    if (!validateFileType(file)) {
      return NextResponse.json(
        { error: "Invalid file type. Allowed types: PDF, DOC, DOCX, XLS, XLSX, CSV" },
        { status: 400 }
      );
    }

    // Validate file extension
    if (!validateFileExtension(file.name)) {
      return NextResponse.json(
        { error: "Invalid file extension. Allowed: .pdf, .doc, .docx, .xls, .xlsx, .csv" },
        { status: 400 }
      );
    }

    // Validate file size
    if (!validateFileSize(file)) {
      return NextResponse.json(
        { error: "File size exceeds 10MB limit. Please upload a smaller file." },
        { status: 400 }
      );
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    // Create upload path
    const timestamp = new Date().getTime();
    const sanitizedEmail = email.replace(/[^a-z0-9]/g, "_");
    const filePath = `diaspora-forms/${sanitizedEmail}/${type}_${timestamp}_${file.name}`;

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Upload to Supabase storage
    const { data, error } = await supabase.storage
      .from("diaspora-forms")
      .upload(filePath, buffer, {
        contentType: file.type,
        upsert: false,
      });

    if (error) {
      console.error("Upload error:", error);
      return NextResponse.json({ error: "Failed to upload file" }, { status: 500 });
    }

    // Get public URL
    const {
      data: { publicUrl },
    } = supabase.storage.from("diaspora-forms").getPublicUrl(filePath);

    return NextResponse.json({ filePath: publicUrl });
  } catch (err) {
    console.error("File upload API error:", err);
    return NextResponse.json({ error: "Failed to process upload" }, { status: 500 });
  }
}
