import { BusinessCoachLanding } from '@/components/business-coach/business-coach-landing';
import { CoachFooter } from '@/components/business-coach/coach-footer';
import { CoachNavbar } from '@/components/business-coach/coach-navbar';

export default function Home() {
  return (
    <>
      <CoachNavbar />
      <BusinessCoachLanding />
      <CoachFooter />
    </>
  );
}
