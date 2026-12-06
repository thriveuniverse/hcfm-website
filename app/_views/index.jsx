// Page key → view component. Both the English and French routes render these.
import HomeView from "./home";
import HowItWorksView from "./how-it-works";
import EvidenceAssessmentView from "./evidence-assessment";
import ServicesView from "./services";
import ClaimCheckView from "./claim-check";
import DueDiligenceView from "./due-diligence";
import CaseStudiesView from "./case-studies";
import PalmHouseView from "./palm-house";
import DemonstrationsView from "./demonstrations";
import HeritageCollaborationView from "./heritage-collaboration";
import FaqView from "./faq";
import AboutView from "./about";
import ContactView from "./contact";
import LegalView from "./legal";

const PrivacyView = (props) => <LegalView {...props} doc="privacy" />;
const TermsView = (props) => <LegalView {...props} doc="terms" />;

export const views = {
  home: HomeView,
  "how-it-works": HowItWorksView,
  "evidence-assessment": EvidenceAssessmentView,
  services: ServicesView,
  "claim-check": ClaimCheckView,
  "due-diligence": DueDiligenceView,
  "case-studies": CaseStudiesView,
  "palm-house": PalmHouseView,
  demonstrations: DemonstrationsView,
  "heritage-collaboration": HeritageCollaborationView,
  faq: FaqView,
  about: AboutView,
  contact: ContactView,
  privacy: PrivacyView,
  terms: TermsView,
};
