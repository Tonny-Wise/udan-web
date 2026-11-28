import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: NextRequest) {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const body = await req.json();
    const {
      sectionA,
      sectionB,
      sectionC,
      sectionD,
      sectionE,
      sectionF,
      sectionG,
      sectionH,
      sectionI,
      businessPlanUrl,
      otherDocumentsUrls,
    } = body;

    // Validate required fields
    if (!sectionA?.email || !sectionA?.firstName) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    // Insert into members table
    const { error: dbError } = await supabase.from("members").insert({
      // Section A
      full_name: sectionA.firstName,
      surname: sectionA.surname,
      diaspora_number: sectionA.diasporaNumber || null,
      city_of_residence: sectionA.cityOfResidence || null,
      date_of_birth: sectionA.dateOfBirth || null,
      gender: sectionA.gender || null,
      address: sectionA.address || null,
      email: sectionA.email,
      phone: sectionA.phone,
      country: sectionA.country,
      home_district: sectionA.homeDistrict || null,
      diaspora_networks: sectionA.diasporaNetworks || null,
      agribusiness_networks: sectionA.agribusinessNetworks || null,
      // Section B
      education_level: sectionB.educationLevel || null,
      agriculture_training: sectionB.agricultureTraining || null,
      // Section C
      expertise_crop: sectionC.subsectorCrop,
      expertise_livestock: sectionC.subsectorLivestock,
      expertise_aquaculture: sectionC.subsectorAquaculture,
      expertise_horticulture: sectionC.subsectorHorticulture,
      expertise_forestry: sectionC.subsectorForestry,
      expertise_services: sectionC.subsectorServices,
      expertise_services_specify: sectionC.serviceType || null,
      expertise_other: sectionC.subsectorOther,
      expertise_other_specify: sectionC.subsectorOtherSpecify || null,
      crop_commodity: sectionC.cropCommodity || null,
      livestock_type: sectionC.livestockType || null,
      aquaculture_type: sectionC.aquacultureType || null,
      horticulture_type: sectionC.horticultureType || null,
      fish_type: sectionC.fishType || null,
      forestry_type: sectionC.forestryType || null,
      service_type: sectionC.serviceType || null,
      tech_type: sectionC.techType || null,
      // Section D
      has_business: sectionD.hasBusiness === "yes",
      business_name: sectionD.businessName || null,
      business_registration: sectionD.businessRegistration || null,
      business_location_type: sectionD.businessLocationType || null,
      enterprise_type_crop: sectionD.enterpriseTypeCrop,
      enterprise_type_livestock: sectionD.enterpriseTypeLivestock,
      enterprise_type_animal_husbandry: sectionD.enterpriseTypeAnimalHusbandry,
      enterprise_type_fish: sectionD.enterpriseTypeFish,
      enterprise_type_forestry: sectionD.enterpriseTypeForestry,
      enterprise_type_tech: sectionD.enterpriseTypeTech,
      enterprise_type_other: sectionD.enterpriseTypeOther,
      enterprise_type_other_specify: sectionD.enterpriseTypeOtherSpecify || null,
      value_chain_production: sectionD.valueChainProduction,
      value_chain_aggregation: sectionD.valueChainAggregation,
      value_chain_processing: sectionD.valueChainProcessing,
      value_chain_distribution: sectionD.valueChainDistribution,
      value_chain_inputs: sectionD.valueChainInputs,
      value_chain_services: sectionD.valueChainServices,
      value_chain_services_specify: sectionD.valueChainServicesSpecify || null,
      role_owner: sectionD.roleOwner,
      role_financier: sectionD.roleFinancier,
      role_permanent: sectionD.rolePermanent,
      role_temporary: sectionD.roleTemporary,
      role_cooperative: sectionD.roleCooperative,
      role_other: sectionD.roleOther,
      role_other_specify: sectionD.roleOtherSpecify || null,
      years_experience: sectionD.yearsExperience || null,
      employees_permanent: sectionD.employeesPermanent
        ? parseInt(sectionD.employeesPermanent)
        : null,
      employee_permanent_age: sectionD.employeePermanentAge || null,
      employee_permanent_gender: sectionD.employeePermanentGender || null,
      employees_temporary: sectionD.employeesTemporary
        ? parseInt(sectionD.employeesTemporary)
        : null,
      employee_temporary_age: sectionD.employeeTemporaryAge || null,
      employee_temporary_gender: sectionD.employeeTemporaryGender || null,
      // Section E
      business_description: sectionE.businessDescription || null,
      target_customers: sectionE.targetCustomers || null,
      major_suppliers: sectionE.majorSuppliers || null,
      partners: sectionE.partners || null,
      target_market: sectionE.targetMarket || null,
      // Section F
      has_business_plan: sectionF.hasBusinessPlan === "yes",
      growth_plans: sectionF.growthPlans || null,
      // Section G
      join_network: sectionG.joinNetwork === "yes",
      network_expectations: sectionG.networkExpectations || null,
      willing_invest: sectionG.willingInvest === "yes",
      invest_subsector_crop: sectionG.investSubsectorCrop,
      invest_subsector_livestock: sectionG.investSubsectorLivestock,
      invest_subsector_fish: sectionG.investSubsectorFish,
      invest_subsector_forestry: sectionG.investSubsectorForestry,
      invest_subsector_tech: sectionG.investSubsectorTech,
      interest_collaboration: sectionG.interestCollaboration === "yes",
      collab_suppliers: sectionG.collabSuppliers,
      collab_customers: sectionG.collabCustomers,
      collab_youth_monitoring: sectionG.collabYouthMonitoring,
      collab_community_investment: sectionG.collabCommunityInvestment,
      collab_mentorship: sectionG.collabMentorship,
      willing_mentor: sectionH.willingMentor === "yes",
      mentor_subsector: sectionH.mentorSubsector || null,
      mentor_engagement_crop: sectionH.mentorEngagementCrop,
      mentor_engagement_processing: sectionH.mentorEngagementProcessing,
      mentor_engagement_management: sectionH.mentorEngagementManagement,
      mentor_engagement_market: sectionH.mentorEngagementMarket,
      mentor_engagement_staff: sectionH.mentorEngagementStaff,
      mentor_engagement_tech: sectionH.mentorEngagementTech,
      mentor_engagement_other: sectionH.mentorEngagementOther,
      participated_mentorship: sectionH.participatedMentorship === "yes",
      years_providing_mentorship: sectionH.yearsProvidingMentorship || null,
      mentorship_hours: sectionH.mentorshipHours || null,
      mentorship_frequency: sectionH.mentorshipFrequency || null,
      // Section H-I
      business_plan_file: businessPlanUrl || null,
      other_documents: otherDocumentsUrls?.length ? JSON.stringify(otherDocumentsUrls) : null,
      useful_links: sectionI.usefulLinks || null,
      website_url: sectionI.websiteUrl || null,
      // Metadata
      form_progress: 100,
      form_saved_at: new Date().toISOString(),
      status: "submitted",
      registration_type: "Diaspora Application", // Default for diaspora form
    });

    if (dbError) {
      console.error("Database error:", dbError);
      console.error("Error details:", JSON.stringify(dbError, null, 2));
      return NextResponse.json(
        { error: "Failed to save application. Please try again.", details: dbError?.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Diaspora application API error:", err);
    return NextResponse.json(
      { error: "Failed to submit application. Please try again." },
      { status: 500 }
    );
  }
}
