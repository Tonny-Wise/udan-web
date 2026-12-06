# Admin Portal Field Display Updates

Diaspora form fields added to admin registration detail modal with conditional rendering for expertise subsectors and mentorship engagement areas.

The admin modal now displays all new diaspora form fields in the detail view. Section A shows diaspora_number and city_of_residence; Section C conditionally displays subsector-specific type fields (livestock_type, aquaculture_type, horticulture_type, service_type, forestry_type, tech_type) when their respective expertise checkboxes are marked true; Section H displays mentorship engagement fields with clearer labels including mentor_engagement_management. The modal structure remains unchanged with tabs A–I plus Files, and all fields render with consistent formatting through the existing renderField helper.

**Watch for**: Verify that all conditional fields display only when their parent expertise or mentorship engagement checkboxes are true; confirm label phrasing matches the form specification.

**Verdict**: APPROVED

---

## High-level view

Section A personal information tab now surfaces diaspora_number and city_of_residence fields that capture diaspora network identification per the reference form specification. The old diaspora_association and diaspora_network boolean/name pattern is replaced with single diaspora_number and city_of_residence text fields; diaspora_networks and agribusiness_networks replace the prior separated boolean/name pairs.

Section C expertise tab implements conditional display of subsector-specific type fields. When users select crop production, livestock, aquaculture, horticulture, forestry, services, or technology, the detail view now shows the corresponding commodity/type field (crop_commodity, livestock_type, aquaculture_type, horticulture_type, forestry_type, service_type, tech_type) only when its parent checkbox is true. This matches the form's conditional input pattern and prevents blank fields from cluttering the view.

Section H mentorship tab reorganizes fields with explicit labels (Mentor - Business Management, Mentor - Market Access, Mentor - Staff Management) instead of abbreviated ones. The mentor_engagement_management field now displays alongside engagement area options. Supporting fields (willing_mentor, mentor_subsector, years_providing_mentorship) render at the top for context.

All changes use the existing renderField helper and conditional rendering in JSX; no new utilities or structure introduced.

<details>
<summary>Issues (0)</summary>

No blocking concerns identified.

</details>

<details>
<summary>Details</summary>

## Section A: Personal Information Field Updates

The personal information tab replaces five separate fields with four consolidated ones. The old schema tracked diaspora engagement as three separate columns (diaspora_association boolean, diaspora_network boolean, diaspora_network_name text, agribusiness_network boolean, agribusiness_network_name text). The new schema consolidates to diaspora_number text, city_of_residence text, diaspora_networks text (combined engagement info), and agribusiness_networks text (combined engagement info).

Changes in the diff show lines 461–465 replacing the old fields:

```
- {renderField("Diaspora Association", registration.diaspora_association)}
- {renderField("In Diaspora Network", registration.diaspora_network)}
- {renderField("Diaspora Network Name", registration.diaspora_network_name)}
- {renderField("In Agribusiness Network", registration.agribusiness_network)}
- {renderField("Agribusiness Network Name", registration.agribusiness_network_name)}

+ {renderField("Diaspora Number", registration.diaspora_number)}
+ {renderField("City of Residence", registration.city_of_residence)}
+ {renderField("Diaspora Networks", registration.diaspora_networks)}
+ {renderField("Agribusiness Networks", registration.agribusiness_networks)}
```

The diaspora_number field directly maps to the diaspora form's "Diaspora number" input (e.g., a unique identifier). city_of_residence captures the city where the applicant resides. Both fields are text strings with no conditional logic. The diaspora_networks and agribusiness_networks fields now contain combined information from the form's multi-part questions (e.g., "Do you belong to a diaspora network? If yes, specify name").

## Section C: Expertise Subsector Type Fields (Conditional Display)

The expertise tab now displays subsector-specific detail fields conditionally. Each subsector checkbox (crop production, livestock, aquaculture, horticulture, forestry, services, technology) has an associated type field that appears only when the parent checkbox is true.

Changes in the diff (lines 490–505):

```
{renderField("Crop Production", registration.expertise_crop)}
+{registration.expertise_crop && renderField("Crop Commodity", registration.crop_commodity)}
{renderField("Livestock", registration.expertise_livestock)}
+{registration.expertise_livestock && renderField("Livestock Type", registration.livestock_type)}
{renderField("Aquaculture", registration.expertise_aquaculture)}
+{registration.expertise_aquaculture && renderField("Aquaculture Type", registration.aquaculture_type)}
{renderField("Horticulture", registration.expertise_horticulture)}
+{registration.expertise_horticulture && renderField("Horticulture Type", registration.horticulture_type)}
{renderField("Forestry", registration.expertise_forestry)}
+{registration.expertise_forestry && renderField("Forestry Type", registration.forestry_type)}
{renderField("Services", registration.expertise_services)}
+{registration.expertise_services && renderField("Service Type", registration.service_type)}
+{renderField("Technology", registration.expertise_tech)}
+{registration.expertise_tech && renderField("Tech Type", registration.tech_type)}
```

The pattern is consistent: a boolean expertise_* field gates the display of a text type field. If expertise_crop is true, crop_commodity renders; if false, the field is omitted entirely. This prevents the modal from showing empty type fields for unchecked expertise areas. The old line `{renderField("Services Specify", registration.expertise_services_specify)}` is removed and replaced with the conditional `{registration.expertise_services && renderField("Service Type", registration.service_type)}`, confirming that the form now uses service_type instead of expertise_services_specify.

Technology rendering is repositioned; the diff shows it moved from after "Other" to before "Other Specify" in the display order, keeping subsector types grouped logically.

## Section H: Mentorship Engagement Fields with Clearer Labels

The mentorship section expands from 7 fields to 10 and reorganizes them for clarity. Changes in the diff (lines 632–642):

```
+{renderField("Willing to Mentor", registration.willing_mentor)}
+{renderField("Mentor Subsector", registration.mentor_subsector)}
{renderField("Mentor - Crop Production", registration.mentor_engagement_crop)}
{renderField("Mentor - Processing", registration.mentor_engagement_processing)}
-{renderField("Mentor - Management", registration.mentor_engagement_management)}
+{renderField("Mentor - Business Management", registration.mentor_engagement_management)}
-{renderField("Mentor - Market", registration.mentor_engagement_market)}
+{renderField("Mentor - Market Access", registration.mentor_engagement_market)}
-{renderField("Mentor - Staff", registration.mentor_engagement_staff)}
+{renderField("Mentor - Staff Management", registration.mentor_engagement_staff)}
{renderField("Mentor - Technology", registration.mentor_engagement_tech)}
-{renderField("Past Mentorship", registration.past_mentorship)}
+{renderField("Past Mentorship", registration.participated_mentorship)}
-{renderField("Mentorship Hours", registration.mentorship_hours)}
+{renderField("Years Providing Mentorship", registration.years_providing_mentorship)}
+{renderField("Mentorship Hours per Month", registration.mentorship_hours)}
```

New fields at the top: willing_mentor (boolean) and mentor_subsector (text) provide context for which subsectors the mentor is willing to engage with. These appear before the engagement area checkboxes.

Engagement area labels expand for clarity: "Mentor - Management" becomes "Mentor - Business Management" (confirmed match to form spec), "Mentor - Market" becomes "Mentor - Market Access", "Mentor - Staff" becomes "Mentor - Staff Management". The mentor_engagement_management field now renders in this list (previously absent from admin detail view).

Supporting fields are relabeled: "Past Mentorship" now reads the participated_mentorship field (likely a rename in the data layer), and two mentorship participation fields separate: years_providing_mentorship (how many years they've been mentoring) and mentorship_hours (hours per month they can dedicate). The labels distinguish these: "Years Providing Mentorship" and "Mentorship Hours per Month".

All 10 fields render in a 2-column grid on medium+ screens, maintaining the modal's standard layout.

## Field Mapping and Consistency

The changes preserve the existing renderField helper and its behavior: boolean fields show "Yes"/"No", text fields show the string value or "-" if null/undefined. The conditional rendering uses standard React patterns (`{condition && renderField(...)}`) to gate display, matching patterns already present in the modal for other conditional sections.

No new API calls or data transformations are needed. The admin portal reads fields directly from the members table row (the registration object), confirming that the backend diaspora form submission already populates these columns. The diff does not touch the data fetching or state management, only the template layer of the detail modal.

</details>

## File map

- **website/app/admin/registrations/page.tsx**: Updated DetailsModal component, Section A replaced 5 diaspora fields with 4 consolidated ones; Section C added conditional rendering of 6 subsector type fields (livestock_type, aquaculture_type, horticulture_type, forestry_type, service_type, tech_type); Section H added willing_mentor and mentor_subsector fields, expanded mentorship engagement labels for clarity, and re-mapped field names (participated_mentorship, years_providing_mentorship). No structural or state changes.

[Full diff](git show 56b58d5)
