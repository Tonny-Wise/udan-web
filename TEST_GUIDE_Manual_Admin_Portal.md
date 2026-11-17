# Admin Portal Manual Testing Guide

## Overview
This guide provides step-by-step instructions to test the Admin Portal list view, search, filter, export, and detail modal functionality.

**Test Date:** November 16, 2024  
**Test Environment:** http://localhost:3000  
**Admin Password:** `udan@admin2026`  
**Test User Email:** `diaspora-test-1794847447960@udandiaspora.org`

---

## Part 1: Admin Portal Access & Login

### Step 1.1: Navigate to Admin Portal
1. Open your browser
2. Go to `http://localhost:3000/admin`
3. **Expected Result:** Login page displays with:
   - Title: "Admin Portal"
   - Subtitle: "Sign in to access registrations and reports"
   - Password input field
   - "Sign In" button
   - "← Back to Home" link

### Step 1.2: Enter Admin Password
1. Click on the password input field
2. Type: `udan@admin2026`
3. Click "Sign In" button
4. **Expected Result:** Page redirects to `http://localhost:3000/admin/registrations`

---

## Part 2: Verify List View Display

### Step 2.1: Check Page Header
1. After successful login, verify the page header shows:
   - Title: "Registrations Management"
   - Subtitle: "View and manage all UDAN membership registrations"
   - "Logout" button (top right)
   - "← Home" link (top right)

**Expected Result:** ✓ Header displays correctly

### Step 2.2: Verify Table Columns
1. Scroll down to the table section
2. Verify the following 8 columns are present (left to right):
   - **Name** - Shows full_name
   - **Email** - Shows email address
   - **Phone** - Shows phone number
   - **Country** - Shows country name
   - **Role** - Shows registration_type (e.g., "Individual", "Organization")
   - **Status** - Shows status with color badge (Pending=yellow, Approved=green, Rejected=red)
   - **Date** - Shows created_at formatted as MM/DD/YYYY
   - **Action** - Shows "View Details" button

**Expected Result:** ✓ All 8 columns visible with proper alignment

### Step 2.3: Verify Statistics Cards
1. Look above the table for 4 statistics cards
2. Each card should show:
   - **Card 1 (Blue):** "Total" with number count
   - **Card 2 (Yellow):** "Pending" with number count
   - **Card 3 (Green):** "Approved" with number count
   - **Card 4 (Red):** "Rejected" with number count

**Expected Result:** ✓ All 4 statistics cards display with correct styling

---

## Part 3: Verify Test Record in List

### Step 3.1: Locate Test Submission
1. In the table, look for a row with:
   - **Email:** `diaspora-test-1794847447960@udandiaspora.org`
2. Verify the row contains data in all columns
3. Note the status of this record

**Expected Result:** ✓ Test record appears in list with populated data

### Step 3.2: Check Record Details
Record should show:
- Full Name: (test user name)
- Email: diaspora-test-1794847447960@udandiaspora.org
- Phone: (populated or dash if empty)
- Country: (should be populated)
- Role: (registration_type value)
- Status: (pending/approved/rejected)
- Date: (current or recent date)

**Expected Result:** ✓ Test record has complete data across all columns

---

## Part 4: Test Search by Name

### Step 4.1: Search for Test User by Name
1. Scroll to the top of the page to the search/filter section
2. Find the search input field with placeholder "Search by name or email..."
3. Clear any existing text
4. Type the test user's full name (from Step 3.2)
5. Watch the table in real-time

**Expected Result:** ✓ Table filters to show only matching record(s)

### Step 4.2: Verify Search Works with Partial Text
1. Clear the search field
2. Type only part of the user's name (e.g., first 3 letters)
3. Watch the results update

**Expected Result:** ✓ Partial search matches work correctly

### Step 4.3: Clear Search
1. Clear the search field completely
2. Wait for table to refresh

**Expected Result:** ✓ Table shows all records again

---

## Part 5: Test Search by Email

### Step 5.1: Search by Full Email
1. Click the search input field
2. Type: `diaspora-test-1794847447960@udandiaspora.org`
3. Watch the table update

**Expected Result:** ✓ Table filters to show the test record

### Step 5.2: Search by Partial Email
1. Clear the search field
2. Type: `diaspora-test`
3. Watch results update

**Expected Result:** ✓ Partial email search matches correctly

### Step 5.3: Search for Non-Existent Email
1. Clear the search field
2. Type: `nonexistent@test.com`
3. Watch the table

**Expected Result:** ✓ Table shows "No registrations found" message

---

## Part 6: Test Status Filter

### Step 6.1: Filter by All Status
1. Find the status filter dropdown (shows "All Status")
2. Verify it's set to "All Status"
3. Note the record count in the table

**Expected Result:** ✓ All records display

### Step 6.2: Filter by Pending
1. Click the status filter dropdown
2. Select "Pending"
3. Watch the table update

**Expected Result:** ✓ Only records with status="pending" display

### Step 6.3: Filter by Approved
1. Click the status filter dropdown
2. Select "Approved"
3. Watch the table update

**Expected Result:** ✓ Only records with status="approved" display

### Step 6.4: Filter by Rejected
1. Click the status filter dropdown
2. Select "Rejected"
3. Watch the table update

**Expected Result:** ✓ Only records with status="rejected" display

### Step 6.5: Reset to All Status
1. Click the status filter dropdown
2. Select "All Status"

**Expected Result:** ✓ All records display again

---

## Part 7: Test Combined Search & Filter

### Step 7.1: Search + Filter Together
1. In the search field, type the test user's name
2. Change the status filter to "Pending"
3. Watch the table update

**Expected Result:** ✓ Table shows only test record if its status is "Pending", or "No registrations found" if status differs

### Step 7.2: Clear and Reset
1. Clear the search field
2. Reset status filter to "All Status"

**Expected Result:** ✓ Table returns to showing all records

---

## Part 8: Test Statistics Cards Update

### Step 8.1: Statistics with Filter
1. Apply a status filter (e.g., "Pending")
2. Watch the statistics cards

**Expected Result:** 
- If filters are applied, statistics may update to reflect filtered data, OR
- Statistics continue showing totals (verify actual behavior)
- The "Showing X of Y registrations" text at bottom updates

### Step 8.2: Statistics Reset
1. Clear filter and search
2. Watch statistics reset to show all totals

**Expected Result:** ✓ Statistics reflect full dataset

---

## Part 9: Test View Details Modal

### Step 9.1: Open Details Modal
1. Find the test user's row in the table
2. Click the "View Details" button in the Action column
3. Wait for modal to open

**Expected Result:** ✓ Modal opens with user information displayed

### Step 9.2: Verify Modal Header
The modal header should show:
- Test user's full name
- Test user's email address
- Close button (×)

**Expected Result:** ✓ Header displays correct user information

### Step 9.3: Verify Tab Navigation
1. Look at the tab navigation bar below the header
2. You should see tabs labeled: Section A, Section B, Section C, ..., Section I, Files

**Expected Result:** ✓ All 10 tabs visible and accessible

### Step 9.4: Verify Section A (Personal Information)
1. Click on "Section A" tab (should be selected by default)
2. Verify the following fields are displayed in a 2-column grid:
   - Full Name
   - Surname
   - Email
   - Phone
   - Date of Birth
   - Gender
   - Address
   - Country
   - Home District
   - Diaspora Association
   - In Diaspora Network
   - Diaspora Network Name
   - In Agribusiness Network
   - Agribusiness Network Name

**Expected Result:** ✓ All 14 fields visible with populated or "-" values

### Step 9.5: Verify Section B (Education & Training)
1. Click "Section B" tab
2. Verify fields:
   - Education Level
   - Agriculture Training

**Expected Result:** ✓ Both fields display

### Step 9.6: Verify Section C (Area of Expertise)
1. Click "Section C" tab
2. Verify at least these fields are visible:
   - Crop Production (Yes/No)
   - Livestock (Yes/No)
   - Aquaculture (Yes/No)
   - Horticulture (Yes/No)
   - Forestry (Yes/No)
   - Services (Yes/No)
   - Services Specify (text)
   - Other (Yes/No)
   - Other Specify (text)
   - Crop Commodity (text)

**Expected Result:** ✓ All expertise fields display correctly

### Step 9.7: Verify Section D (Business Description)
1. Click "Section D" tab
2. Verify grid contains multiple business-related fields including:
   - Has Business (Yes/No)
   - Business Name
   - Business Registration
   - Enterprise Types (multiple checkboxes)
   - Value Chain categories
   - Roles (Owner/CEO, Financier, etc.)
   - Years of Experience
   - Employee counts

**Expected Result:** ✓ ~24 business fields visible

### Step 9.8: Verify Section E (Business & Operating Model)
1. Click "Section E" tab
2. Verify text area fields:
   - Business Description
   - Target Customers
   - Major Suppliers
   - Partners
   - Target Market

**Expected Result:** ✓ All narrative fields display with populated text or "-"

### Step 9.9: Verify Section F (Strategy & Future Plans)
1. Click "Section F" tab
2. Verify fields:
   - Has Business Plan (Yes/No)
   - Growth Plans (text area)

**Expected Result:** ✓ Fields display

### Step 9.10: Verify Section G (Interests)
1. Click "Section G" tab
2. Verify multiple interest-related fields display

**Expected Result:** ✓ Section G content loads

### Step 9.11: Verify Section H (Mentorship)
1. Click "Section H" tab
2. Verify mentorship fields display

**Expected Result:** ✓ Section H content loads

### Step 9.12: Verify Section I (Links)
1. Click "Section I" tab
2. Verify fields:
   - Website URL
   - Useful Links

**Expected Result:** ✓ Links section displays

### Step 9.13: Verify Files Tab
1. Click "Files" tab
2. Verify sections for:
   - Business Plan File (with download link if available)
   - Other Documents (with download links if available)

**Expected Result:** ✓ Files section displays with appropriate links or "-" placeholders

### Step 9.14: Test File Links (if available)
1. If business_plan_file URL is present, click on "📄 Download Business Plan"
2. File should begin downloading

**Expected Result:** ✓ File download initiates successfully

### Step 9.15: Close Modal
1. Click the × button in top-right of modal OR click outside the modal area
2. Modal should close

**Expected Result:** ✓ Modal closes and returns to list view

---

## Part 10: Test Export Functionality

### Step 10.1: Export CSV
1. Ensure you're back at the list view (modal closed)
2. Click the "📊 Export CSV" button
3. A CSV file should download to your computer
4. Open the file with a text editor or Excel

**Expected Result:**
- ✓ File downloads as `udan-registrations-YYYY-MM-DD.csv`
- ✓ File contains at least 88+ columns including all form fields
- ✓ First row contains headers
- ✓ All registered members appear as data rows
- ✓ Test record is included

### Step 10.2: Verify CSV Contains All Fields
1. Open the downloaded CSV in Excel
2. Check column headers include:
   - Basic: ID, Full Name, Email, Phone, Status
   - Section A: A.1-A.14 (personal info)
   - Section B: B.1-B.2 (education)
   - Section C: C.1-C.10 (expertise)
   - Section D: D.1-D.24+ (business)
   - Section E: E.1-E.5 (business model)
   - Section F: F.1-F.2 (strategy)
   - Section G: G.1-G.14+ (interests)
   - Section H: H.1-H.9+ (mentorship)
   - Section I: I.1-I.2 (links)
   - Plus file reference columns

**Expected Result:** ✓ CSV contains all 88+ fields organized by section

### Step 10.3: Export Excel
1. Click the "📈 Export Excel" button
2. An XLSX file should download

**Expected Result:**
- ✓ File downloads as `udan-registrations-YYYY-MM-DD.xlsx`
- ✓ File opens in Excel with proper formatting
- ✓ Contains all columns and data (same as CSV)
- ✓ Multiple rows display in cells (not truncated)

### Step 10.4: Export PDF
1. Click the "📄 Export PDF" button
2. A PDF file should download

**Expected Result:**
- ✓ File downloads as `udan-registrations-YYYY-MM-DD.pdf`
- ✓ PDF opens in PDF viewer
- ✓ Contains member data in a structured format
- ✓ May display as table or report format

### Step 10.5: Verify Test Record in Exports
1. Check all three export files for the test record
2. Look for the row with test email: `diaspora-test-1794847447960@udandiaspora.org`

**Expected Result:** ✓ Test record appears in all three export formats

---

## Part 11: Mobile Responsiveness (Optional)

### Step 11.1: Resize Browser to Mobile Width
1. Press F12 to open Developer Tools
2. Click the mobile device toggle (or Ctrl+Shift+M)
3. Select a mobile device preset (e.g., iPhone 12)

### Step 11.2: Check Mobile Layout
1. Verify the header is still readable
2. Check if table is responsive or has horizontal scroll
3. Verify search and filter inputs are accessible
4. Test buttons work on touch-sized targets

**Expected Result:** ✓ UI adapts to mobile width appropriately

---

## Part 12: Error Handling

### Step 12.1: Test Logout
1. Click the "Logout" button
2. You should be redirected to login page

**Expected Result:** ✓ Logout works and clears admin session

### Step 12.2: Try Accessing Registrations Without Login
1. In address bar, go to `http://localhost:3000/admin/registrations`
2. You should be redirected to login page

**Expected Result:** ✓ Auth check redirects to login

---

## Test Results Summary

After completing all steps above, fill in this checklist:

| Test Area | Pass (Y/N) | Notes |
|-----------|-----------|-------|
| Admin portal loads | | |
| Login works with correct password | | |
| List view displays all 8 columns | | |
| Test record visible in list | | |
| Statistics cards display | | |
| Search by name works | | |
| Search by email works | | |
| Status filter works (all values) | | |
| View Details button opens modal | | |
| Modal shows all 10 tabs | | |
| Tab A (Personal Info) displays all fields | | |
| Tab B displays education fields | | |
| Tabs C-I load without errors | | |
| Files tab shows document links | | |
| File download links work | | |
| Modal closes properly | | |
| CSV export works | | |
| CSV contains 88+ fields | | |
| Excel export works | | |
| PDF export works | | |
| Export files include test record | | |
| Logout works | | |
| Auth redirect works | | |

---

## Known Issues / Bugs Found

(Record any issues encountered during testing below)

| Issue | Description | Severity |
|-------|-------------|----------|
| | | |
| | | |

---

## Additional Notes

- Admin password is set in `.env.local` as `ADMIN_PASSWORD=udan@admin2026`
- All registrations are stored in Supabase `members` table
- The system supports 88+ fields across 9 form sections plus files
- Statistics cards update in real-time based on current database state
- Search is case-insensitive and supports partial matching
- All filters are applied on the client-side for instant feedback

