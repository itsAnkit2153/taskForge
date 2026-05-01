import { Routes, Route } from 'react-router-dom'
import Layout from './pages/Layout'
import { Toaster } from 'react-hot-toast'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import Team from './pages/Team'
import ProjectDetails from './pages/ProjectDetails'
import TaskDetails from './pages/TaskDetails'

import { 
  SignedIn, 
  SignedOut, 
  SignIn, 
  OrganizationSwitcher, 
  useOrganization,
  useOrganizationList
} from "@clerk/clerk-react";

const AppContent = () => {
  const { organization } = useOrganization();
  const { setActive, organizationList, isLoaded } = useOrganizationList();

  // 🔥 Wait until Clerk loads
  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  // 🔥 AUTO-SET ACTIVE ORG (THIS WAS MISSING)
  if (!organization && organizationList?.length > 0) {
    setActive({ organization: organizationList[0].organization.id });
    return <div>Setting organization...</div>;
  }

  // 🔥 If still no org → show selector
  if (!organization) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Select Organization</h2>
        <OrganizationSwitcher />
      </div>
    );
  }

  return (
    <>
      <OrganizationSwitcher />
      <Toaster />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="team" element={<Team />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projectsDetail" element={<ProjectDetails />} />
          <Route path="taskDetails" element={<TaskDetails />} />
        </Route>
      </Routes>
    </>
  );
};

const App = () => {
  return (
    <>
      <SignedOut>
        <SignIn />
      </SignedOut>

      <SignedIn>
        <AppContent />
      </SignedIn>
    </>
  );
};

export default App;