import { useState, useEffect } from "react";
import { Toaster } from "./components/ui/sonner";
import LoginPage from "./components/LoginPage";
import DashboardScreen from "./components/DashboardScreen";
import StudentsPage from "./components/StudentsPage";
import LiveViewPage from "./components/LiveViewPage";
import imgImage6 from "figma:asset/ba285bf74cd62a741661d546a2c72704f132327c.png";
import { initialPeriodData } from "./components/DashboardScreen";

type PageType = 'dashboard' | 'students' | 'recordings';

export type StudentStatus = "present" | "tardy" | "absent" | "excused" | "unexcused";

export interface StudentHistoryEntry {
  status: string;
  time: string;
  date: string;
  source: string;
}

export interface Student {
  id: number;
  name: string;
  grade: string;
  status: StudentStatus;
  attendance: number;
  tardies: number;
  absences: number;
  alerts: string[];
  image: string;
  history: StudentHistoryEntry[];
  parentName?: string;
  parentEmail?: string;
  preferredLanguage?: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  school: string;
  department: string;
  profilePhoto: string;
}

// Period/Class data structure
export interface PeriodData {
  className: string;
  students: Student[];
}

const defaultUserProfile: UserProfile = {
  fullName: "Admin User",
  email: "admin@attendease.com",
  phone: "+1 (555) 123-4567",
  school: "Lincoln High School",
  department: "Science Department",
  profilePhoto: imgImage6,
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    // Load user profile from localStorage on initial mount
    const savedProfile = localStorage.getItem('attendease_userProfile');
    if (savedProfile) {
      try {
        return JSON.parse(savedProfile);
      } catch (e) {
        return defaultUserProfile;
      }
    }
    return defaultUserProfile;
  });

  // Load period data from localStorage or use default
  const [periodData, setPeriodData] = useState<Record<string, PeriodData>>(() => {
    const savedData = localStorage.getItem('attendease_periodData');
    if (savedData) {
      try {
        return JSON.parse(savedData);
      } catch (e) {
        return initialPeriodData;
      }
    }
    return initialPeriodData;
  });

  // Save user profile to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('attendease_userProfile', JSON.stringify(userProfile));
  }, [userProfile]);

  // Save period data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('attendease_periodData', JSON.stringify(periodData));
  }, [periodData]);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('dashboard'); // Reset to dashboard on logout
  };

  // Show login page if not logged in
  if (!isLoggedIn) {
    return (
      <>
        <LoginPage onLogin={handleLogin} />
        <Toaster position="top-right" />
      </>
    );
  }

  // Show the appropriate page based on currentPage
  return (
    <>
      {currentPage === 'dashboard' && (
        <DashboardScreen 
          onNavigate={(page) => setCurrentPage(page as PageType)}
          onLogout={handleLogout}
          userProfile={userProfile}
          onUpdateUserProfile={setUserProfile}
          periodData={periodData}
          onUpdatePeriodData={setPeriodData}
        />
      )}
      {currentPage === 'students' && (
        <StudentsPage 
          onNavigate={(page) => setCurrentPage(page as PageType)}
          onLogout={handleLogout}
          userProfile={userProfile}
          onUpdateUserProfile={setUserProfile}
          periodData={periodData}
          onUpdatePeriodData={setPeriodData}
        />
      )}
      {currentPage === 'recordings' && (
        <LiveViewPage 
          onNavigate={(page) => setCurrentPage(page as PageType)}
          onLogout={handleLogout}
          userProfile={userProfile}
          onUpdateUserProfile={setUserProfile}
          periodData={periodData}
        />
      )}
      <Toaster position="top-right" />
    </>
  );
}
