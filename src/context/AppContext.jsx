import { createContext, useContext, useState } from 'react';
import { currentUser, employees, leaveRequests as initialLeaveRequests, documents as initialDocuments, courses as initialCourses } from '../data/dummyData';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [user] = useState(currentUser);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [allEmployees] = useState(employees);
  const [leaveRequests, setLeaveRequests] = useState(initialLeaveRequests);
  const [docs, setDocs] = useState(initialDocuments);
  const [courseList, setCourseList] = useState(initialCourses);
  const [notifications] = useState([
    { id: 1, message: '2 pending leave requests need your approval', read: false },
    { id: 2, message: 'Performance review cycle starts next week', read: false },
    { id: 3, message: 'New policy document uploaded', read: true },
  ]);

  const toggleSidebar = () => setSidebarCollapsed(prev => !prev);

  const approveLeave = (id) => {
    setLeaveRequests(prev => prev.map(lr =>
      lr.id === id ? { ...lr, status: 'approved', approvedBy: user.firstName + ' ' + user.lastName } : lr
    ));
  };

  const rejectLeave = (id, reason) => {
    setLeaveRequests(prev => prev.map(lr =>
      lr.id === id ? { ...lr, status: 'rejected', rejectedReason: reason } : lr
    ));
  };

  const addLeaveRequest = (request) => {
    setLeaveRequests(prev => [request, ...prev]);
  };

  const addDocument = (doc) => {
    setDocs(prev => [doc, ...prev]);
  };

  const enrollCourse = (courseId) => {
    setCourseList(prev => prev.map(c =>
      c.id === courseId
        ? { ...c, status: 'in-progress', enrolledDate: new Date().toISOString().split('T')[0], completedModules: 0 }
        : c
    ));
  };

  return (
    <AppContext.Provider value={{
      user,
      sidebarCollapsed,
      toggleSidebar,
      allEmployees,
      leaveRequests,
      approveLeave,
      rejectLeave,
      addLeaveRequest,
      docs,
      addDocument,
      courseList,
      enrollCourse,
      notifications,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
