// Index of all content files. Add a namespace here when adding a page.
// English is the source; French files hold reviewed or draft translations of the same keys.

import enCommon from "./en/common.json";
import enHome from "./en/home.json";
import enFaq from "./en/faq.json";
import enHowItWorks from "./en/how-it-works.json";
import enEvidenceAssessment from "./en/evidence-assessment.json";
import enServices from "./en/services.json";
import enClaimCheck from "./en/claim-check.json";
import enDueDiligence from "./en/due-diligence.json";
import enCaseStudies from "./en/case-studies.json";
import enPalmHouse from "./en/palm-house.json";
import enDemonstrations from "./en/demonstrations.json";
import enHeritageCollaboration from "./en/heritage-collaboration.json";
import enAbout from "./en/about.json";
import enContact from "./en/contact.json";
import enLegal from "./en/legal.json";
import frCommon from "./fr/common.json";
import frHome from "./fr/home.json";
import frFaq from "./fr/faq.json";
import frHowItWorks from "./fr/how-it-works.json";
import frEvidenceAssessment from "./fr/evidence-assessment.json";
import frServices from "./fr/services.json";
import frClaimCheck from "./fr/claim-check.json";
import frDueDiligence from "./fr/due-diligence.json";
import frCaseStudies from "./fr/case-studies.json";
import frPalmHouse from "./fr/palm-house.json";
import frDemonstrations from "./fr/demonstrations.json";
import frHeritageCollaboration from "./fr/heritage-collaboration.json";
import frAbout from "./fr/about.json";
import frContact from "./fr/contact.json";
import frLegal from "./fr/legal.json";
import frReview from "./fr/_review.json";

export const namespaces = ["common", "home", "faq", "how-it-works", "evidence-assessment", "services", "claim-check", "due-diligence", "case-studies", "palm-house", "demonstrations", "heritage-collaboration", "about", "contact", "legal"];

export const content = {
  en: {
    "common": enCommon,
    "home": enHome,
    "faq": enFaq,
    "how-it-works": enHowItWorks,
    "evidence-assessment": enEvidenceAssessment,
    "services": enServices,
    "claim-check": enClaimCheck,
    "due-diligence": enDueDiligence,
    "case-studies": enCaseStudies,
    "palm-house": enPalmHouse,
    "demonstrations": enDemonstrations,
    "heritage-collaboration": enHeritageCollaboration,
    "about": enAbout,
    "contact": enContact,
    "legal": enLegal,
  },
  fr: {
    "common": frCommon,
    "home": frHome,
    "faq": frFaq,
    "how-it-works": frHowItWorks,
    "evidence-assessment": frEvidenceAssessment,
    "services": frServices,
    "claim-check": frClaimCheck,
    "due-diligence": frDueDiligence,
    "case-studies": frCaseStudies,
    "palm-house": frPalmHouse,
    "demonstrations": frDemonstrations,
    "heritage-collaboration": frHeritageCollaboration,
    "about": frAbout,
    "contact": frContact,
    "legal": frLegal,
  },
};

export const review = { fr: frReview };
