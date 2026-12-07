import HomePage from './HomePage'
import ResultPage from './ResultPage'
import LoginPage from './LoginPage'
import DashboardPage from './DashboardPage'
import IssuePage from './IssuePage'
import { organizationName, startDocuments } from '../data/documents'

// Screens assembled from the UI-kit components.
// Navigation between screens works in the prototype itself: npm run dev

export default {
  title: 'Екрани',
  parameters: { layout: 'fullscreen' },
}

export const Home = {
  render: () => <HomePage />,
}

export const HomeMobile = {
  render: () => <HomePage />,
  globals: { viewport: { value: 'mobile1', isRotated: false } },
}

export const ResultValid = {
  render: () => (
    <ResultPage code="DOC-2026-0142" documentList={startDocuments} organizationName={organizationName} />
  ),
}

export const ResultRevoked = {
  render: () => (
    <ResultPage code="DOC-2026-0120" documentList={startDocuments} organizationName={organizationName} />
  ),
}

export const ResultNotFound = {
  render: () => (
    <ResultPage code="DOC-2026-9999" documentList={startDocuments} organizationName={organizationName} />
  ),
}

export const Login = {
  render: () => <LoginPage />,
}

export const Dashboard = {
  render: () => (
    <DashboardPage documentList={startDocuments} organizationName={organizationName} onRevoke={() => {}} />
  ),
}

export const DashboardEmpty = {
  render: () => (
    <DashboardPage documentList={[]} organizationName={organizationName} onRevoke={() => {}} />
  ),
}

export const Issue = {
  render: () => (
    <IssuePage organizationName={organizationName} nextCode="DOC-2026-0143" onIssue={() => {}} />
  ),
}
