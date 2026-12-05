import { Navigate, useLocation } from 'react-router-dom';
import PlaceholderPage from '@/components/PlaceholderPage';
import { PAGES } from '@/lib/pages';

export default function Onboarding() {
  return <PlaceholderPage page={PAGES.find((p) => p.path === '/onboarding')!} />;
}
