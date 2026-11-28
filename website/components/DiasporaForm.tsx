"use client";

import { useState, useEffect, useCallback } from "react";

interface OtherDocument {
  file: File;
  name: string;
}

interface UdanFormData {
  sectionA: {
    firstName: string;
    surname: string;
    dateOfBirth: string;
    gender: string;
    address: string;
    email: string;
    phone: string;
    country: string;
    cityOfResidence: string;
    homeDistrict: string;
    diasporaNumber: string;
    diasporaAssociation: string;
    diasporaNetworks: string;
    agribusinessNetworks: string;
  };
  sectionB: {
    educationLevel: string;
    agricultureTraining: string;
  };
  sectionC: {
    primarySubsector: string;
    subsectorCrop: boolean;
    subsectorLivestock: boolean;
    subsectorAquaculture: boolean;
    subsectorHorticulture: boolean;
    subsectorFish: boolean;
    subsectorForestry: boolean;
    subsectorServices: boolean;
    subsectorTech: boolean;
    subsectorOther: boolean;
    subsectorOtherSpecify: string;
    cropCommodity: string;
    livestockType: string;
    aquacultureType: string;
    horticultureType: string;
    fishType: string;
    forestryType: string;
    serviceType: string;
    techType: string;
  };
  sectionD: {
    hasBusiness: string;
    businessName: string;
    businessRegistration: string;
    businessLocationType: string;
    valueChainProduction: boolean;
    valueChainAggregation: boolean;
    valueChainProcessing: boolean;
    valueChainDistribution: boolean;
    valueChainInputs: boolean;
    valueChainServices: boolean;
    valueChainServicesSpecify: string;
    roleOwner: boolean;
    roleFinancier: boolean;
    rolePermanent: boolean;
    roleTemporary: boolean;
    roleCooperative: boolean;
    roleOther: boolean;
    roleOtherSpecify: string;
    yearsExperience: string;
    employeesPermanent: string;
    employeesTemporary: string;
    employeePermanentAge: string;
    employeePermanentGender: string;
    employeeTemporaryAge: string;
    employeeTemporaryGender: string;
  };
  sectionE: {
    businessDescription: string;
    targetCustomers: string;
    majorSuppliers: string;
    partners: string;
    targetMarket: string;
  };
  sectionF: {
    hasBusinessPlan: string;
    growthPlans: string;
  };
  sectionG: {
    joinNetwork: string;
    networkExpectations: string;
    willingInvest: string;
    interestCollaboration: string;
    collabSuppliers: boolean;
    collabCustomers: boolean;
    collabYouthMonitoring: boolean;
    collabCommunityInvestment: boolean;
    collabMentorship: boolean;
  };
  sectionH: {
    willingMentor: string;
    mentorSubsector: string;
    mentorEngagementCrop: boolean;
    mentorEngagementProcessing: boolean;
    mentorEngagementManagement: boolean;
    mentorEngagementMarket: boolean;
    mentorEngagementStaff: boolean;
    mentorEngagementTech: boolean;
    mentorEngagementOther: boolean;
    participatedMentorship: string;
    yearsProvidingMentorship: string;
    mentorshipHours: string;
    mentorshipFrequency: string;
  };
  sectionI: {
    businessPlanFileName: string;
    otherDocuments: OtherDocument[];
    usefulLinks: string;
    websiteUrl: string;
  };
}

const initialFormData: UdanFormData = {
  sectionA: {
    firstName: "",
    surname: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    email: "",
    phone: "",
    country: "",
    cityOfResidence: "",
    homeDistrict: "",
    diasporaNumber: "",
    diasporaAssociation: "",
    diasporaNetworks: "",
    agribusinessNetworks: "",
  },
  sectionB: { educationLevel: "", agricultureTraining: "" },
  sectionC: {
    primarySubsector: "",
    subsectorCrop: false,
    subsectorLivestock: false,
    subsectorAquaculture: false,
    subsectorHorticulture: false,
    subsectorFish: false,
    subsectorForestry: false,
    subsectorServices: false,
    subsectorTech: false,
    subsectorOther: false,
    subsectorOtherSpecify: "",
    cropCommodity: "",
    livestockType: "",
    aquacultureType: "",
    horticultureType: "",
    fishType: "",
    forestryType: "",
    serviceType: "",
    techType: "",
  },
  sectionD: {
    hasBusiness: "",
    businessName: "",
    businessRegistration: "",
    businessLocationType: "",
    valueChainProduction: false,
    valueChainAggregation: false,
    valueChainProcessing: false,
    valueChainDistribution: false,
    valueChainInputs: false,
    valueChainServices: false,
    valueChainServicesSpecify: "",
    roleOwner: false,
    roleFinancier: false,
    rolePermanent: false,
    roleTemporary: false,
    roleCooperative: false,
    roleOther: false,
    roleOtherSpecify: "",
    yearsExperience: "",
    employeesPermanent: "",
    employeesTemporary: "",
    employeePermanentAge: "",
    employeePermanentGender: "",
    employeeTemporaryAge: "",
    employeeTemporaryGender: "",
  },
  sectionE: {
    businessDescription: "",
    targetCustomers: "",
    majorSuppliers: "",
    partners: "",
    targetMarket: "",
  },
  sectionF: { hasBusinessPlan: "", growthPlans: "" },
  sectionG: {
    joinNetwork: "",
    networkExpectations: "",
    willingInvest: "",
    interestCollaboration: "",
    collabSuppliers: false,
    collabCustomers: false,
    collabYouthMonitoring: false,
    collabCommunityInvestment: false,
    collabMentorship: false,
  },
  sectionH: {
    willingMentor: "",
    mentorSubsector: "",
    mentorEngagementCrop: false,
    mentorEngagementProcessing: false,
    mentorEngagementManagement: false,
    mentorEngagementMarket: false,
    mentorEngagementStaff: false,
    mentorEngagementTech: false,
    mentorEngagementOther: false,
    participatedMentorship: "",
    yearsProvidingMentorship: "",
    mentorshipHours: "",
    mentorshipFrequency: "",
  },
  sectionI: {
    businessPlanFileName: "",
    otherDocuments: [],
    usefulLinks: "",
    websiteUrl: "",
  },
};

const ALLOWED_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "text/csv",
];

const MAX_FILE_SIZE = 10485760; // 10MB in bytes

export default function DiasporaForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<UdanFormData>(initialFormData);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");
  const [saveStatus, setSaveStatus] = useState<"idle" | "saved">("idle");
  const [hasAutoLoaded, setHasAutoLoaded] = useState(false);
  const [businessPlanError, setBusinessPlanError] = useState("");
  const [otherDocumentsError, setOtherDocumentsError] = useState("");

  const steps = [
    "Personal Information",
    "Education",
    "Business & Expertise",
    "Business Operations",
    "Strategy & Plans",
    "Interests",
    "Mentorship",
    "Files & Links",
  ];

  useEffect(() => {
    if (hasAutoLoaded) return;
    // Use constant storage key independent of email to ensure reliable data recovery
    const storageKey = "udan_diaspora_form_draft";
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setFormData(parsed);
      } catch (e) {
        console.error("Failed to load form data:", e);
      }
    }
    setHasAutoLoaded(true);
  }, [hasAutoLoaded]);

  const saveToLocalStorage = useCallback((data: UdanFormData) => {
    // Use constant storage key independent of email to ensure reliable data recovery
    const storageKey = "udan_diaspora_form_draft";
    localStorage.setItem(storageKey, JSON.stringify(data));
  }, []);

  const updateFormData = useCallback((updates: Partial<UdanFormData>) => {
    const newData = { ...formData, ...updates };
    setFormData(newData);
    saveToLocalStorage(newData);
  }, [formData, saveToLocalStorage]);

  const validateSection = (step: number): boolean => {
    switch (step) {
      case 0:
        return !!(
          formData.sectionA.firstName &&
          formData.sectionA.surname &&
          formData.sectionA.email &&
          formData.sectionA.phone &&
          formData.sectionA.country
        );
      case 1:
        return !!formData.sectionB.educationLevel;
      case 2:
        const hasSubsector =
          formData.sectionC.subsectorCrop ||
          formData.sectionC.subsectorLivestock ||
          formData.sectionC.subsectorAquaculture ||
          formData.sectionC.subsectorHorticulture ||
          formData.sectionC.subsectorFish ||
          formData.sectionC.subsectorForestry ||
          formData.sectionC.subsectorServices ||
          formData.sectionC.subsectorTech ||
          formData.sectionC.subsectorOther;
        return hasSubsector;
      case 3:
        return formData.sectionD.hasBusiness !== "" && (formData.sectionD.hasBusiness === "no" || formData.sectionD.yearsExperience !== "");
      case 4:
        return !!(formData.sectionE.businessDescription && formData.sectionE.targetCustomers);
      case 5:
        return formData.sectionF.hasBusinessPlan !== "";
      case 6:
        return formData.sectionG.joinNetwork !== "";
      case 7:
        return formData.sectionH.willingMentor !== "";
      case 8:
        return true;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateSection(currentStep)) {
      // Skip Strategy & Plans step (index 4) if user has no business
      let nextStep = currentStep + 1;
      if (currentStep === 3 && formData.sectionD.hasBusiness === "no") {
        nextStep = 5; // Skip to Interests (step 5)
      }
      
      if (nextStep < steps.length) {
        setCurrentStep(nextStep);
        setSubmitMessage("");
      }
    } else {
      setSubmitMessage("Please complete all required fields (*) in this section");
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      let prevStep = currentStep - 1;
      // Skip Strategy & Plans step (index 4) if user has no business
      if (prevStep === 4 && formData.sectionD.hasBusiness === "no") {
        prevStep = 3;
      }
      setCurrentStep(prevStep);
    }
  };

  const handleSaveContinueLater = () => {
    saveToLocalStorage(formData);
    setSaveStatus("saved");
    // Clear the saved notification after 3 seconds
    setTimeout(() => setSaveStatus("idle"), 3000);
  };

  const uploadFile = async (file: File, type: string, email: string): Promise<string | null> => {
    const formDataUpload = new FormData();
    formDataUpload.append("file", file);
    formDataUpload.append("type", type);
    formDataUpload.append("email", email);

    try {
      const res = await fetch("/api/upload-diaspora-file", {
        method: "POST",
        body: formDataUpload,
      });
      const data = await res.json();
      if (!res.ok) {
        console.error("File upload error:", data.error);
        return null;
      }
      return data.filePath || null;
    } catch (err) {
      console.error("File upload error:", err);
      return null;
    }
  };


  const validateOtherDocumentsFile = (file: File): string => {
    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      return `${file.name}: Invalid file type. Allowed: PDF, DOC, DOCX, XLS, XLSX, CSV`;
    }
    if (file.size > MAX_FILE_SIZE) {
      return `${file.name}: File size exceeds 10MB limit (${(file.size / 1024 / 1024).toFixed(2)}MB)`;
    }
    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateSection(currentStep)) {
      setSubmitMessage("Please complete all required fields");
      return;
    }

    setSubmitStatus("loading");
    setSubmitMessage("");

    try {
      let businessPlanUrl = "";
      const otherDocumentsUrls: string[] = [];

      // Upload all other documents
      for (const doc of formData.sectionI.otherDocuments) {
        const uploadRes = await uploadFile(
          doc.file,
          "other_documents",
          formData.sectionA.email
        );
        if (uploadRes) otherDocumentsUrls.push(uploadRes);
      }

      const res = await fetch("/api/diaspora-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          businessPlanUrl,
          otherDocumentsUrls,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitStatus("success");
        localStorage.removeItem("udan_diaspora_form_draft");
        setFormData(initialFormData);
        setCurrentStep(0);
      } else {
        setSubmitStatus("error");
        setSubmitMessage(data.error || "Failed to submit application");
      }
    } catch (err) {
      console.error("Submission error:", err);
      setSubmitStatus("error");
      setSubmitMessage("An error occurred while submitting the application");
    }
  };

  const getSelectedSubsector = (): string => {
    if (formData.sectionC.subsectorCrop) return "Crop production";
    if (formData.sectionC.subsectorLivestock) return "Animal husbandry and animal nutrition";
    if (formData.sectionC.subsectorAquaculture) return "Aquaculture";
    if (formData.sectionC.subsectorHorticulture) return "Horticulture";
    if (formData.sectionC.subsectorFish) return "Fish farming";
    if (formData.sectionC.subsectorForestry) return "Forestry, agro-forestry";
    if (formData.sectionC.subsectorServices) return "Services";
    if (formData.sectionC.subsectorTech) return "Crop, animal and fish technologies";
    if (formData.sectionC.subsectorOther) return formData.sectionC.subsectorOtherSpecify || "Other";
    return "Not specified";
  };

  const Checkbox = ({
    label,
    checked,
    onChange,
  }: {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
  }) => (
    <label className="flex items-center gap-2.5 cursor-pointer select-none">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="sr-only" />
      <span
        aria-hidden="true"
        className={`w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 transition-all ${
          checked ? "border-[#63b849] bg-[#63b849]" : "border-gray-300 bg-white"
        }`}
      >
        {checked && <span className="text-white text-xs">✓</span>}
      </span>
      <span className="text-sm text-[#1b2238]">{label}</span>
    </label>
  );

  return (
    <div>
      {submitStatus === "success" && (
        <div className="bg-gradient-to-br from-[#f0f9ed] to-[#e8f5e1] rounded-2xl p-8 sm:p-12 border border-[#63b849]/40 text-center">
          <div className="w-16 h-16 rounded-full bg-[#63b849] text-white flex items-center justify-center mx-auto mb-6 text-3xl font-bold">
            ✓
          </div>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#1b2238] mb-3">Congratulations!</h2>
          <p className="text-sm text-gray-700 max-w-md mx-auto mb-2 font-semibold">
            You are now a member of UDAN
          </p>
          <p className="text-sm text-gray-700 max-w-md mx-auto mb-8">
            Welcome to the Uganda Diaspora Agribusiness Network.
          </p>
          <button
            onClick={() => {
              setFormData(initialFormData);
              setCurrentStep(0);
              setSubmitStatus("idle");
            }}
            className="inline-flex items-center justify-center px-6 py-2.5 bg-[#63b849] text-white text-xs font-bold rounded-full hover:bg-[#558c3d] transition-colors"
          >
            Start New Application
          </button>
        </div>
      )}

      {submitStatus !== "success" && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm">
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-heading font-bold text-lg text-[#1b2238]">{steps[currentStep]}</h2>
              <span className="text-xs font-semibold text-gray-600">
                Step {currentStep + 1} of {steps.length}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-[#63b849] h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {currentStep === 0 && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">First Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your first name"
                      value={formData.sectionA.firstName}
                      onChange={(e) => updateFormData({ sectionA: { ...formData.sectionA, firstName: e.target.value } })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Surname *</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your surname"
                      value={formData.sectionA.surname}
                      onChange={(e) => updateFormData({ sectionA: { ...formData.sectionA, surname: e.target.value } })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Date of Birth</label>
                    <input
                      type="date"
                      value={formData.sectionA.dateOfBirth}
                      onChange={(e) =>
                        updateFormData({ sectionA: { ...formData.sectionA, dateOfBirth: e.target.value } })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Gender</label>
                    <select
                      value={formData.sectionA.gender}
                      onChange={(e) => updateFormData({ sectionA: { ...formData.sectionA, gender: e.target.value } })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                    >
                      <option value="">Select gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Address</label>
                  <input
                    type="text"
                    placeholder="Enter your address"
                    value={formData.sectionA.address}
                    onChange={(e) => updateFormData({ sectionA: { ...formData.sectionA, address: e.target.value } })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="Enter your email"
                      value={formData.sectionA.email}
                      onChange={(e) => updateFormData({ sectionA: { ...formData.sectionA, email: e.target.value } })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Telephone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Enter your phone number"
                      value={formData.sectionA.phone}
                      onChange={(e) => updateFormData({ sectionA: { ...formData.sectionA, phone: e.target.value } })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Country of Residence *</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your country"
                      value={formData.sectionA.country}
                      onChange={(e) =>
                        updateFormData({ sectionA: { ...formData.sectionA, country: e.target.value } })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">City of Residence</label>
                    <input
                      type="text"
                      placeholder="Enter your city"
                      value={formData.sectionA.cityOfResidence}
                      onChange={(e) =>
                        updateFormData({ sectionA: { ...formData.sectionA, cityOfResidence: e.target.value } })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Diaspora Number</label>
                    <input
                      type="text"
                      placeholder="Enter your diaspora number"
                      value={formData.sectionA.diasporaNumber}
                      onChange={(e) =>
                        updateFormData({ sectionA: { ...formData.sectionA, diasporaNumber: e.target.value } })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Home District in Uganda</label>
                    <input
                      type="text"
                      placeholder="Enter your home district"
                      value={formData.sectionA.homeDistrict}
                      onChange={(e) =>
                        updateFormData({ sectionA: { ...formData.sectionA, homeDistrict: e.target.value } })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Diaspora Association/Group</label>
                  <input
                    type="text"
                    placeholder="Enter association or group name (if any)"
                    value={formData.sectionA.diasporaAssociation}
                    onChange={(e) =>
                      updateFormData({ sectionA: { ...formData.sectionA, diasporaAssociation: e.target.value } })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Diaspora Networks</label>
                  <textarea
                    placeholder="List any diaspora networks or associations you are part of"
                    value={formData.sectionA.diasporaNetworks}
                    onChange={(e) =>
                      updateFormData({
                        sectionA: { ...formData.sectionA, diasporaNetworks: e.target.value },
                      })
                    }
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Agribusiness Networks</label>
                  <textarea
                    placeholder="List any agribusiness networks or associations you are part of"
                    value={formData.sectionA.agribusinessNetworks}
                    onChange={(e) =>
                      updateFormData({
                        sectionA: { ...formData.sectionA, agribusinessNetworks: e.target.value },
                      })
                    }
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                  />
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Level of Education *</label>
                  <select
                    required
                    value={formData.sectionB.educationLevel}
                    onChange={(e) =>
                      updateFormData({ sectionB: { ...formData.sectionB, educationLevel: e.target.value } })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                  >
                    <option value="">Select education level</option>
                    <option value="Primary">Primary</option>
                    <option value="Secondary">Secondary</option>
                    <option value="Vocational">Vocational/Technical</option>
                    <option value="Diploma">Diploma</option>
                    <option value="Degree">Degree</option>
                    <option value="Masters">Masters</option>
                    <option value="PhD">PhD</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Agricultural Training (Last 5 Years)</label>
                  <textarea
                    placeholder="Describe any training in agriculture or agribusiness you have received in the last 5 years"
                    value={formData.sectionB.agricultureTraining}
                    onChange={(e) =>
                      updateFormData({ sectionB: { ...formData.sectionB, agricultureTraining: e.target.value } })
                    }
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <p className="text-xs text-gray-600 mb-4">What's your primary business subsector? *</p>

                <div className="space-y-3">
                  <Checkbox
                    label="Crop production"
                    checked={formData.sectionC.subsectorCrop}
                    onChange={(checked) =>
                      updateFormData({ sectionC: { ...formData.sectionC, subsectorCrop: checked } })
                    }
                  />
                  {formData.sectionC.subsectorCrop && (
                    <div className="ml-6">
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Specific Crop Commodity</label>
                      <input
                        type="text"
                        placeholder="e.g., Coffee, Maize, Tea"
                        value={formData.sectionC.cropCommodity}
                        onChange={(e) =>
                          updateFormData({ sectionC: { ...formData.sectionC, cropCommodity: e.target.value } })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      />
                    </div>
                  )}
                  <Checkbox
                    label="Animal husbandry and animal nutrition"
                    checked={formData.sectionC.subsectorLivestock}
                    onChange={(checked) =>
                      updateFormData({ sectionC: { ...formData.sectionC, subsectorLivestock: checked } })
                    }
                  />
                  {formData.sectionC.subsectorLivestock && (
                    <div className="ml-6">
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Specify Livestock Type</label>
                      <input
                        type="text"
                        placeholder="e.g., Dairy cattle, Poultry, Goats"
                        value={formData.sectionC.livestockType}
                        onChange={(e) =>
                          updateFormData({ sectionC: { ...formData.sectionC, livestockType: e.target.value } })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      />
                    </div>
                  )}
                  <Checkbox
                    label="Aquaculture"
                    checked={formData.sectionC.subsectorAquaculture}
                    onChange={(checked) =>
                      updateFormData({ sectionC: { ...formData.sectionC, subsectorAquaculture: checked } })
                    }
                  />
                  {formData.sectionC.subsectorAquaculture && (
                    <div className="ml-6">
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Specify Aquaculture Type</label>
                      <input
                        type="text"
                        placeholder="e.g., Fish ponds, Hatchery, Water farming"
                        value={formData.sectionC.aquacultureType}
                        onChange={(e) =>
                          updateFormData({ sectionC: { ...formData.sectionC, aquacultureType: e.target.value } })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      />
                    </div>
                  )}
                  <Checkbox
                    label="Horticulture"
                    checked={formData.sectionC.subsectorHorticulture}
                    onChange={(checked) =>
                      updateFormData({ sectionC: { ...formData.sectionC, subsectorHorticulture: checked } })
                    }
                  />
                  {formData.sectionC.subsectorHorticulture && (
                    <div className="ml-6">
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Specify Horticulture Type</label>
                      <input
                        type="text"
                        placeholder="e.g., Fruits, Vegetables, Flowers"
                        value={formData.sectionC.horticultureType}
                        onChange={(e) =>
                          updateFormData({ sectionC: { ...formData.sectionC, horticultureType: e.target.value } })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      />
                    </div>
                  )}
                  <Checkbox
                    label="Fish farming"
                    checked={formData.sectionC.subsectorFish}
                    onChange={(checked) =>
                      updateFormData({ sectionC: { ...formData.sectionC, subsectorFish: checked } })
                    }
                  />
                  {formData.sectionC.subsectorFish && (
                    <div className="ml-6">
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Specify Fish Type</label>
                      <input
                        type="text"
                        placeholder="e.g., Tilapia, Catfish, Trout"
                        value={formData.sectionC.fishType}
                        onChange={(e) =>
                          updateFormData({ sectionC: { ...formData.sectionC, fishType: e.target.value } })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      />
                    </div>
                  )}
                  <Checkbox
                    label="Forestry, agro-forestry"
                    checked={formData.sectionC.subsectorForestry}
                    onChange={(checked) =>
                      updateFormData({ sectionC: { ...formData.sectionC, subsectorForestry: checked } })
                    }
                  />
                  {formData.sectionC.subsectorForestry && (
                    <div className="ml-6">
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Specify Forestry Type</label>
                      <input
                        type="text"
                        placeholder="e.g., Timber, Fruit trees, Agroforestry"
                        value={formData.sectionC.forestryType}
                        onChange={(e) =>
                          updateFormData({ sectionC: { ...formData.sectionC, forestryType: e.target.value } })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      />
                    </div>
                  )}
                  <Checkbox
                    label="Services (please specify)"
                    checked={formData.sectionC.subsectorServices}
                    onChange={(checked) =>
                      updateFormData({ sectionC: { ...formData.sectionC, subsectorServices: checked } })
                    }
                  />
                  {formData.sectionC.subsectorServices && (
                    <div className="ml-6">
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Specify Service Type</label>
                      <input
                        type="text"
                        placeholder="e.g., Consulting, Transportation, Equipment rental"
                        value={formData.sectionC.serviceType}
                        onChange={(e) =>
                          updateFormData({ sectionC: { ...formData.sectionC, serviceType: e.target.value } })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      />
                    </div>
                  )}
                  <Checkbox
                    label="Crop, animal and fish technologies"
                    checked={formData.sectionC.subsectorTech}
                    onChange={(checked) =>
                      updateFormData({ sectionC: { ...formData.sectionC, subsectorTech: checked } })
                    }
                  />
                  {formData.sectionC.subsectorTech && (
                    <div className="ml-6">
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Specify Technology Focus</label>
                      <input
                        type="text"
                        placeholder="e.g., Solar irrigation, Drones, Soil sensors"
                        value={formData.sectionC.techType}
                        onChange={(e) =>
                          updateFormData({ sectionC: { ...formData.sectionC, techType: e.target.value } })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      />
                    </div>
                  )}
                  <Checkbox
                    label="Other"
                    checked={formData.sectionC.subsectorOther}
                    onChange={(checked) =>
                      updateFormData({ sectionC: { ...formData.sectionC, subsectorOther: checked } })
                    }
                  />
                  {formData.sectionC.subsectorOther && (
                    <div className="ml-6">
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Please Specify</label>
                      <input
                        type="text"
                        placeholder="Describe other subsector"
                        value={formData.sectionC.subsectorOtherSpecify}
                        onChange={(e) =>
                          updateFormData({
                            sectionC: { ...formData.sectionC, subsectorOtherSpecify: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="block text-xs font-semibold text-gray-700 mb-3">Do you have an agribusiness in Uganda? *</label>
                  <div className="flex gap-4">
                    {["yes", "no"].map((val) => (
                      <label key={val} className="flex items-center gap-2">
                        <input
                          type="radio"
                          value={val}
                          checked={formData.sectionD.hasBusiness === val}
                          onChange={(e) =>
                            updateFormData({ sectionD: { ...formData.sectionD, hasBusiness: e.target.value } })
                          }
                          className="sr-only"
                        />
                        <span
                          className={`w-4 h-4 rounded-full border-2 ${
                            formData.sectionD.hasBusiness === val
                              ? "border-[#63b849] bg-[#63b849]"
                              : "border-gray-300"
                          }`}
                        />
                        <span className="text-xs">{val === "yes" ? "Yes" : "No"}</span>
                      </label>
                    ))}
                  </div>
                </div>
                {formData.sectionD.hasBusiness === "yes" && (
                  <>
                    <input
                      type="text"
                      placeholder="Business name"
                      value={formData.sectionD.businessName}
                      onChange={(e) =>
                        updateFormData({
                          sectionD: { ...formData.sectionD, businessName: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Business registration number"
                      value={formData.sectionD.businessRegistration}
                      onChange={(e) =>
                        updateFormData({
                          sectionD: { ...formData.sectionD, businessRegistration: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                    />
                    <div>
                      <label className="block text-xs font-bold mb-2">Business location</label>
                      <div className="flex gap-4">
                        {["Town", "District"].map((loc) => (
                          <label key={loc} className="flex items-center gap-2">
                            <input
                              type="radio"
                              value={loc}
                              checked={formData.sectionD.businessLocationType === loc}
                              onChange={(e) =>
                                updateFormData({
                                  sectionD: { ...formData.sectionD, businessLocationType: e.target.value },
                                })
                              }
                              className="sr-only"
                            />
                            <span
                              className={`w-4 h-4 rounded-full border-2 ${
                                formData.sectionD.businessLocationType === loc
                                  ? "border-[#63b849] bg-[#63b849]"
                                  : "border-gray-300"
                              }`}
                            />
                            <span className="text-xs">{loc}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-bold block mb-2">Value chain position</label>
                      <div className="space-y-2">
                        <Checkbox
                          label="Production"
                          checked={formData.sectionD.valueChainProduction}
                          onChange={(c) =>
                            updateFormData({ sectionD: { ...formData.sectionD, valueChainProduction: c } })
                          }
                        />
                        <Checkbox
                          label="Aggregation"
                          checked={formData.sectionD.valueChainAggregation}
                          onChange={(c) =>
                            updateFormData({ sectionD: { ...formData.sectionD, valueChainAggregation: c } })
                          }
                        />
                        <Checkbox
                          label="Processing"
                          checked={formData.sectionD.valueChainProcessing}
                          onChange={(c) =>
                            updateFormData({ sectionD: { ...formData.sectionD, valueChainProcessing: c } })
                          }
                        />
                        <Checkbox
                          label="Distribution"
                          checked={formData.sectionD.valueChainDistribution}
                          onChange={(c) =>
                            updateFormData({ sectionD: { ...formData.sectionD, valueChainDistribution: c } })
                          }
                        />
                        <Checkbox
                          label="Inputs"
                          checked={formData.sectionD.valueChainInputs}
                          onChange={(c) =>
                            updateFormData({ sectionD: { ...formData.sectionD, valueChainInputs: c } })
                          }
                        />
                        <Checkbox
                          label="Services"
                          checked={formData.sectionD.valueChainServices}
                          onChange={(c) =>
                            updateFormData({ sectionD: { ...formData.sectionD, valueChainServices: c } })
                          }
                        />
                        {formData.sectionD.valueChainServices && (
                          <input
                            type="text"
                            placeholder="Specify"
                            value={formData.sectionD.valueChainServicesSpecify}
                            onChange={(e) =>
                              updateFormData({
                                sectionD: { ...formData.sectionD, valueChainServicesSpecify: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none ml-6"
                          />
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-bold block mb-2">Your role</label>
                      <div className="space-y-2">
                        <Checkbox
                          label="Owner/CEO"
                          checked={formData.sectionD.roleOwner}
                          onChange={(c) =>
                            updateFormData({ sectionD: { ...formData.sectionD, roleOwner: c } })
                          }
                        />
                        <Checkbox
                          label="Financier"
                          checked={formData.sectionD.roleFinancier}
                          onChange={(c) =>
                            updateFormData({ sectionD: { ...formData.sectionD, roleFinancier: c } })
                          }
                        />
                        <Checkbox
                          label="Permanent employee"
                          checked={formData.sectionD.rolePermanent}
                          onChange={(c) =>
                            updateFormData({ sectionD: { ...formData.sectionD, rolePermanent: c } })
                          }
                        />
                        <Checkbox
                          label="Temporary employee"
                          checked={formData.sectionD.roleTemporary}
                          onChange={(c) =>
                            updateFormData({ sectionD: { ...formData.sectionD, roleTemporary: c } })
                          }
                        />
                        <Checkbox
                          label="Cooperative member"
                          checked={formData.sectionD.roleCooperative}
                          onChange={(c) =>
                            updateFormData({ sectionD: { ...formData.sectionD, roleCooperative: c } })
                          }
                        />
                        <Checkbox
                          label="Other"
                          checked={formData.sectionD.roleOther}
                          onChange={(c) =>
                            updateFormData({ sectionD: { ...formData.sectionD, roleOther: c } })
                          }
                        />
                        {formData.sectionD.roleOther && (
                          <input
                            type="text"
                            placeholder="Specify"
                            value={formData.sectionD.roleOtherSpecify}
                            onChange={(e) =>
                              updateFormData({
                                sectionD: { ...formData.sectionD, roleOtherSpecify: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none ml-6"
                          />
                        )}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <select
                        value={formData.sectionD.yearsExperience}
                        onChange={(e) =>
                          updateFormData({
                            sectionD: { ...formData.sectionD, yearsExperience: e.target.value },
                          })
                        }
                        className="px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      >
                        <option value="">Years of Experience in This Subsector</option>
                        <option value="1-2">1–2</option>
                        <option value="3-5">3–5</option>
                        <option value="5-10">5–10</option>
                        <option value="10+">10+</option>
                      </select>
                      <input
                        type="number"
                        placeholder="Number of Permanent Employees"
                        min="0"
                        value={formData.sectionD.employeesPermanent}
                        onChange={(e) =>
                          updateFormData({
                            sectionD: { ...formData.sectionD, employeesPermanent: e.target.value },
                          })
                        }
                        className="px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      />
                      <input
                        type="number"
                        placeholder="Number of Temporary Employees"
                        min="0"
                        value={formData.sectionD.employeesTemporary}
                        onChange={(e) =>
                          updateFormData({
                            sectionD: { ...formData.sectionD, employeesTemporary: e.target.value },
                          })
                        }
                        className="px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Permanent Employees: Age Range"
                        value={formData.sectionD.employeePermanentAge}
                        onChange={(e) =>
                          updateFormData({
                            sectionD: { ...formData.sectionD, employeePermanentAge: e.target.value },
                          })
                        }
                        className="px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Permanent Employees: Gender Distribution"
                        value={formData.sectionD.employeePermanentGender}
                        onChange={(e) =>
                          updateFormData({
                            sectionD: { ...formData.sectionD, employeePermanentGender: e.target.value },
                          })
                        }
                        className="px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Temporary Employees: Age Range"
                        value={formData.sectionD.employeeTemporaryAge}
                        onChange={(e) =>
                          updateFormData({
                            sectionD: { ...formData.sectionD, employeeTemporaryAge: e.target.value },
                          })
                        }
                        className="px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Temporary Employees: Gender Distribution"
                        value={formData.sectionD.employeeTemporaryGender}
                        onChange={(e) =>
                          updateFormData({
                            sectionD: { ...formData.sectionD, employeeTemporaryGender: e.target.value },
                          })
                        }
                        className="px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      />
                    </div>
                  </>
                )}
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Business Description *</label>
                  <textarea
                    required
                    placeholder="Describe your business, its operations, and main activities"
                    value={formData.sectionE.businessDescription}
                    onChange={(e) =>
                      updateFormData({
                        sectionE: { ...formData.sectionE, businessDescription: e.target.value },
                      })
                    }
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Target Customers *</label>
                  <textarea
                    required
                    placeholder="Who are your main customers? (e.g., retailers, wholesalers, farmers, consumers)"
                    value={formData.sectionE.targetCustomers}
                    onChange={(e) =>
                      updateFormData({
                        sectionE: { ...formData.sectionE, targetCustomers: e.target.value },
                      })
                    }
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Major Suppliers</label>
                  <textarea
                    placeholder="Who are your main suppliers or input providers?"
                    value={formData.sectionE.majorSuppliers}
                    onChange={(e) =>
                      updateFormData({
                        sectionE: { ...formData.sectionE, majorSuppliers: e.target.value },
                      })
                    }
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Partners</label>
                  <textarea
                    placeholder="Do you have partners? (e.g., NGOs, government agencies, cooperatives, other businesses)"
                    value={formData.sectionE.partners}
                    onChange={(e) =>
                      updateFormData({
                        sectionE: { ...formData.sectionE, partners: e.target.value },
                      })
                    }
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Target Market</label>
                  <textarea
                    placeholder="Where do you sell? (geographic areas, regions, or markets)"
                    value={formData.sectionE.targetMarket}
                    onChange={(e) =>
                      updateFormData({
                        sectionE: { ...formData.sectionE, targetMarket: e.target.value },
                      })
                    }
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                  />
                </div>
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="block text-xs font-semibold text-gray-700 mb-3">Do you have a formal business plan? *</label>
                  <div className="flex gap-4">
                    {["yes", "no"].map((val) => (
                      <label key={val} className="flex items-center gap-2">
                        <input
                          type="radio"
                          value={val}
                          checked={formData.sectionF.hasBusinessPlan === val}
                          onChange={(e) =>
                            updateFormData({
                              sectionF: { ...formData.sectionF, hasBusinessPlan: e.target.value },
                            })
                          }
                          className="sr-only"
                        />
                        <span
                          className={`w-4 h-4 rounded-full border-2 ${
                            formData.sectionF.hasBusinessPlan === val
                              ? "border-[#63b849] bg-[#63b849]"
                              : "border-gray-300"
                          }`}
                        />
                        <span className="text-xs">{val === "yes" ? "Yes" : "No"}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Growth Plans (Next 3 Years) *</label>
                  <textarea
                    required
                    placeholder="Describe your plans for growth and expansion in the next 3 years"
                    value={formData.sectionF.growthPlans}
                    onChange={(e) =>
                      updateFormData({
                        sectionF: { ...formData.sectionF, growthPlans: e.target.value },
                      })
                    }
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                  />
                </div>
              </div>
            )}

            {currentStep === 6 && (
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="block text-xs font-semibold text-gray-700 mb-3">Would you like to join the UDAN network? *</label>
                  <div className="flex gap-4 mb-2">
                    {["yes", "no"].map((val) => (
                      <label key={val} className="flex items-center gap-2">
                        <input
                          type="radio"
                          value={val}
                          checked={formData.sectionG.joinNetwork === val}
                          onChange={(e) =>
                            updateFormData({
                              sectionG: { ...formData.sectionG, joinNetwork: e.target.value },
                            })
                          }
                          className="sr-only"
                        />
                        <span
                          className={`w-4 h-4 rounded-full border-2 ${
                            formData.sectionG.joinNetwork === val
                              ? "border-[#63b849] bg-[#63b849]"
                              : "border-gray-300"
                          }`}
                        />
                        <span className="text-xs">{val === "yes" ? "Yes" : "No"}</span>
                      </label>
                    ))}
                  </div>
                  {formData.sectionG.joinNetwork && (
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        {formData.sectionG.joinNetwork === "yes" ? "Your Expectations from UDAN" : "Why are you not interested?"}
                      </label>
                      <textarea
                        placeholder={
                          formData.sectionG.joinNetwork === "yes"
                            ? "Tell us what you hope to gain from joining UDAN"
                            : "Please explain your reasons"
                        }
                        value={formData.sectionG.networkExpectations}
                        onChange={(e) =>
                          updateFormData({
                            sectionG: { ...formData.sectionG, networkExpectations: e.target.value },
                          })
                        }
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none mt-2"
                      />
                    </div>
                  )}
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="block text-xs font-semibold text-gray-700 mb-3">Are you willing to invest in agribusiness ventures?</label>
                  <div className="flex gap-4 mb-2">
                    {["yes", "no"].map((val) => (
                      <label key={val} className="flex items-center gap-2">
                        <input
                          type="radio"
                          value={val}
                          checked={formData.sectionG.willingInvest === val}
                          onChange={(e) =>
                            updateFormData({
                              sectionG: { ...formData.sectionG, willingInvest: e.target.value },
                            })
                          }
                          className="sr-only"
                        />
                        <span
                          className={`w-4 h-4 rounded-full border-2 ${
                            formData.sectionG.willingInvest === val
                              ? "border-[#63b849] bg-[#63b849]"
                              : "border-gray-300"
                          }`}
                        />
                        <span className="text-xs">{val === "yes" ? "Yes" : "No"}</span>
                      </label>
                    ))}
                  </div>
                  {formData.sectionG.willingInvest === "yes" && (
                    <div className="mt-3">
                      <p className="text-xs text-gray-600 mb-2">
                        Your primary business subsector is: <span className="font-semibold">{getSelectedSubsector()}</span>
                      </p>
                      <p className="text-xs text-gray-500 mb-3">If you'd like to invest in a different subsector, please specify below.</p>
                    </div>
                  )}
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="block text-xs font-semibold text-gray-700 mb-3">Are you interested in collaboration opportunities?</label>
                  <div className="flex gap-4 mb-2">
                    {["yes", "no"].map((val) => (
                      <label key={val} className="flex items-center gap-2">
                        <input
                          type="radio"
                          value={val}
                          checked={formData.sectionG.interestCollaboration === val}
                          onChange={(e) =>
                            updateFormData({
                              sectionG: { ...formData.sectionG, interestCollaboration: e.target.value },
                            })
                          }
                          className="sr-only"
                        />
                        <span
                          className={`w-4 h-4 rounded-full border-2 ${
                            formData.sectionG.interestCollaboration === val
                              ? "border-[#63b849] bg-[#63b849]"
                              : "border-gray-300"
                          }`}
                        />
                        <span className="text-xs">{val === "yes" ? "Yes" : "No"}</span>
                      </label>
                    ))}
                  </div>
                  {formData.sectionG.interestCollaboration === "yes" && (
                    <div className="space-y-2 mt-3">
                      <label className="block text-xs font-semibold text-gray-700">Types of Collaboration (Select all that apply):</label>
                      <Checkbox
                        label="Supplier access"
                        checked={formData.sectionG.collabSuppliers}
                        onChange={(c) =>
                          updateFormData({
                            sectionG: { ...formData.sectionG, collabSuppliers: c },
                          })
                        }
                      />
                      <Checkbox
                        label="Customer identification"
                        checked={formData.sectionG.collabCustomers}
                        onChange={(c) =>
                          updateFormData({
                            sectionG: { ...formData.sectionG, collabCustomers: c },
                          })
                        }
                      />
                      <Checkbox
                        label="Youth monitoring support"
                        checked={formData.sectionG.collabYouthMonitoring}
                        onChange={(c) =>
                          updateFormData({
                            sectionG: { ...formData.sectionG, collabYouthMonitoring: c },
                          })
                        }
                      />
                      <Checkbox
                        label="Community investment"
                        checked={formData.sectionG.collabCommunityInvestment}
                        onChange={(c) =>
                          updateFormData({
                            sectionG: { ...formData.sectionG, collabCommunityInvestment: c },
                          })
                        }
                      />
                      <Checkbox
                        label="Mentorship"
                        checked={formData.sectionG.collabMentorship}
                        onChange={(c) =>
                          updateFormData({
                            sectionG: { ...formData.sectionG, collabMentorship: c },
                          })
                        }
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {currentStep === 7 && (
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="block text-xs font-semibold text-gray-700 mb-3">Are you willing to mentor others? *</label>
                  <div className="flex gap-4">
                    {["yes", "no"].map((val) => (
                      <label key={val} className="flex items-center gap-2">
                        <input
                          type="radio"
                          value={val}
                          checked={formData.sectionH.willingMentor === val}
                          onChange={(e) =>
                            updateFormData({
                              sectionH: { ...formData.sectionH, willingMentor: e.target.value },
                            })
                          }
                          className="sr-only"
                        />
                        <span
                          className={`w-4 h-4 rounded-full border-2 ${
                            formData.sectionH.willingMentor === val
                              ? "border-[#63b849] bg-[#63b849]"
                              : "border-gray-300"
                          }`}
                        />
                        <span className="text-xs">{val === "yes" ? "Yes" : "No"}</span>
                      </label>
                    ))}
                  </div>
                </div>
                {formData.sectionH.willingMentor === "yes" && (
                  <>
                    <div>
                      <p className="text-xs text-gray-600 mb-3">
                        Your primary business subsector is: <span className="font-semibold">{getSelectedSubsector()}</span>
                      </p>
                      <p className="text-xs text-gray-500 mb-3">If you'd like to mentor in a different subsector, please select below.</p>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Preferred Mentorship Subsector (Optional)</label>
                      <select
                        value={formData.sectionH.mentorSubsector}
                        onChange={(e) =>
                          updateFormData({
                            sectionH: { ...formData.sectionH, mentorSubsector: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      >
                        <option value="">Select subsector (or leave blank to use primary)</option>
                        <option value="Crop production">Crop production</option>
                        <option value="Animal husbandry">Animal husbandry and animal nutrition</option>
                        <option value="Aquaculture">Aquaculture</option>
                        <option value="Horticulture">Horticulture</option>
                        <option value="Fish farming">Fish farming</option>
                        <option value="Forestry">Forestry, agro-forestry</option>
                        <option value="Services">Services</option>
                        <option value="Technologies">Crop, animal and fish technologies</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-3">Areas of Mentorship Engagement (Select all that apply):</label>
                      <div className="space-y-2">
                        <Checkbox
                          label="Crop production"
                          checked={formData.sectionH.mentorEngagementCrop}
                          onChange={(c) =>
                            updateFormData({
                              sectionH: { ...formData.sectionH, mentorEngagementCrop: c },
                            })
                          }
                        />
                        <Checkbox
                          label="Processing"
                          checked={formData.sectionH.mentorEngagementProcessing}
                          onChange={(c) =>
                            updateFormData({
                              sectionH: { ...formData.sectionH, mentorEngagementProcessing: c },
                            })
                          }
                        />
                        <Checkbox
                          label="Business management"
                          checked={formData.sectionH.mentorEngagementManagement}
                          onChange={(c) =>
                            updateFormData({
                              sectionH: { ...formData.sectionH, mentorEngagementManagement: c },
                            })
                          }
                        />
                        <Checkbox
                          label="Market access"
                          checked={formData.sectionH.mentorEngagementMarket}
                          onChange={(c) =>
                            updateFormData({
                              sectionH: { ...formData.sectionH, mentorEngagementMarket: c },
                            })
                          }
                        />
                        <Checkbox
                          label="Staff management"
                          checked={formData.sectionH.mentorEngagementStaff}
                          onChange={(c) =>
                            updateFormData({
                              sectionH: { ...formData.sectionH, mentorEngagementStaff: c },
                            })
                          }
                        />
                        <Checkbox
                          label="Technology/Innovation"
                          checked={formData.sectionH.mentorEngagementTech}
                          onChange={(c) =>
                            updateFormData({
                              sectionH: { ...formData.sectionH, mentorEngagementTech: c },
                            })
                          }
                        />
                        <Checkbox
                          label="Other"
                          checked={formData.sectionH.mentorEngagementOther}
                          onChange={(c) =>
                            updateFormData({
                              sectionH: { ...formData.sectionH, mentorEngagementOther: c },
                            })
                          }
                        />
                      </div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <label className="block text-xs font-semibold text-gray-700 mb-3">Have you participated in a mentorship program?</label>
                      <div className="flex gap-4">
                        {["yes", "no"].map((val) => (
                          <label key={val} className="flex items-center gap-2">
                            <input
                              type="radio"
                              value={val}
                              checked={formData.sectionH.participatedMentorship === val}
                              onChange={(e) =>
                                updateFormData({
                                  sectionH: { ...formData.sectionH, participatedMentorship: e.target.value },
                                })
                              }
                              className="sr-only"
                            />
                            <span
                              className={`w-4 h-4 rounded-full border-2 ${
                                formData.sectionH.participatedMentorship === val
                                  ? "border-[#63b849] bg-[#63b849]"
                                  : "border-gray-300"
                              }`}
                            />
                            <span className="text-xs">{val === "yes" ? "Yes" : "No"}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    {formData.sectionH.participatedMentorship === "yes" && (
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">Years of Experience Providing Mentorship</label>
                        <input
                          type="text"
                          placeholder="e.g., 1-2 years, 3-5 years, 5+ years"
                          value={formData.sectionH.yearsProvidingMentorship}
                          onChange={(e) =>
                            updateFormData({
                              sectionH: { ...formData.sectionH, yearsProvidingMentorship: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                        />
                      </div>
                    )}
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Preferred Engagement Type</label>
                      <select
                        value={formData.sectionH.mentorshipFrequency}
                        onChange={(e) =>
                          updateFormData({
                            sectionH: { ...formData.sectionH, mentorshipFrequency: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      >
                        <option value="">Select engagement type</option>
                        <option value="in-person">In-person</option>
                        <option value="online">Online</option>
                        <option value="both">Both in-person and online</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Hours Available per Month</label>
                      <select
                        value={formData.sectionH.mentorshipHours}
                        onChange={(e) =>
                          updateFormData({
                            sectionH: { ...formData.sectionH, mentorshipHours: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                      >
                        <option value="">Select hours per month</option>
                        <option value="1-2">1–2 hours</option>
                        <option value="3-4">3–4 hours</option>
                        <option value="5-6">5–6 hours</option>
                        <option value="7+">7+ hours</option>
                      </select>
                    </div>
                  </>
                )}
              </div>
            )}

            {currentStep === 8 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Other Supporting Documents (Multiple files allowed)</label>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.csv"
                    multiple
                    onChange={(e) => {
                      const files = e.target.files;
                      setOtherDocumentsError("");
                      if (files) {
                        const newDocs = [];
                        for (let i = 0; i < files.length; i++) {
                          const file = files[i];
                          const error = validateOtherDocumentsFile(file);
                          if (error) {
                            setOtherDocumentsError(error);
                            e.target.value = "";
                            return;
                          }
                          newDocs.push({
                            file,
                            name: file.name,
                          });
                        }
                        updateFormData({
                          sectionI: {
                            ...formData.sectionI,
                            otherDocuments: [...formData.sectionI.otherDocuments, ...newDocs],
                          },
                        });
                        // Reset input
                        e.target.value = "";
                      }
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                  />
                  {otherDocumentsError && (
                    <p className="text-xs text-red-600 mt-1">❌ {otherDocumentsError}</p>
                  )}
                  {!otherDocumentsError && (
                    <p className="text-xs text-gray-500 mt-1">Supported formats: PDF, DOC, DOCX, XLS, XLSX, CSV (max 10MB per file)</p>
                  )}
                  {formData.sectionI.otherDocuments.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {formData.sectionI.otherDocuments.map((doc, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                          <span className="text-xs text-gray-600">📎 {doc.name}</span>
                          <button
                            type="button"
                            onClick={() => {
                              updateFormData({
                                sectionI: {
                                  ...formData.sectionI,
                                  otherDocuments: formData.sectionI.otherDocuments.filter((_, i) => i !== idx),
                                },
                              });
                            }}
                            className="text-xs text-red-600 hover:text-red-800 font-semibold"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Website URL</label>
                  <input
                    type="url"
                    placeholder="https://example.com"
                    value={formData.sectionI.websiteUrl}
                    onChange={(e) =>
                      updateFormData({
                        sectionI: { ...formData.sectionI, websiteUrl: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Useful Links & References</label>
                  <textarea
                    placeholder="Paste any useful links related to your business (one per line)"
                    value={formData.sectionI.usefulLinks}
                    onChange={(e) =>
                      updateFormData({
                        sectionI: { ...formData.sectionI, usefulLinks: e.target.value },
                      })
                    }
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:border-[#63b849] outline-none"
                  />
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className="flex-1 px-4 py-2 border border-gray-300 text-[#1b2238] text-xs font-bold rounded-full hover:bg-gray-50 disabled:opacity-50"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={handleSaveContinueLater}
                className="flex-1 px-4 py-2 border border-[#63b849] text-[#63b849] text-xs font-bold rounded-full hover:bg-[#f0f9ed]"
              >
                {saveStatus === "saved" ? "✓ Saved" : "Save & Continue Later"}
              </button>
              {currentStep === steps.length - 1 ? (
                <button
                  type="submit"
                  disabled={submitStatus === "loading"}
                  className="flex-1 px-4 py-2 bg-[#63b849] text-white text-xs font-bold rounded-full hover:bg-[#558c3d] disabled:opacity-50"
                >
                  {submitStatus === "loading" ? "Submitting..." : "Submit"}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex-1 px-4 py-2 bg-[#63b849] text-white text-xs font-bold rounded-full hover:bg-[#558c3d]"
                >
                  Next
                </button>
              )}
            </div>

            {submitMessage && (
              <div
                className={`p-3 rounded-lg text-xs font-semibold ${
                  submitStatus === "error"
                    ? "bg-red-50 text-red-700 border border-red-200"
                    : "bg-blue-50 text-blue-700 border border-blue-200"
                }`}
              >
                {submitMessage}
              </div>
            )}
          </form>
        </div>
      )}
    </div>
  );
}
