// import { Toaster } from "@/components/ui/toaster";
// //import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// // ❌ REMOVED: BrowserRouter (now in main.tsx)
// import { Routes, Route, Navigate } from "react-router-dom";
// // ❌ REMOVED: AuthProvider (now in main.tsx)
// import { ProtectedRoute } from "@/components/ProtectedRoute";
// import Auth from "./pages/Auth";
// import Dashboard from "./pages/Dashboard";
// import Projects from "./pages/Projects";
// import Tasks from "./pages/Tasks";
// import Profile from "./pages/Profile";
// import NotFound from "./pages/NotFound";

// const queryClient = new QueryClient();

// // App is now a functional component to hold the providers and the router logic
// const App = () => (
//   // Contexts that should wrap the entire application
//   <QueryClientProvider client={queryClient}>
//     <TooltipProvider>
//       {/* AuthProvider and BrowserRouter are now external in main.tsx */}
//       {/* We keep the Toasters here, but they could also be in main.tsx */}
//       <Toaster />
//       <Routes>
//         <Route path="/" element={<Navigate to="/dashboard" replace />} />
//         <Route path="/auth" element={<Auth />} />
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute>
//               <Dashboard />
//               <div style={{padding: 20}}>App mounted -test render</div>
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/projects"
//           element={
//             <ProtectedRoute>
//               <Projects />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/tasks"
//           element={
//             <ProtectedRoute>
//               <Tasks />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/profile"
//           element={
//             <ProtectedRoute>
//               <Profile />
//             </ProtectedRoute>
//           }
//         />
//         <Route path="*" element={<NotFound />} />
//       </Routes>
//     </TooltipProvider>
//   </QueryClientProvider>
// );

// export default App;
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/auth" element={<Auth />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects"
          element={
            <ProtectedRoute>
              <Projects />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tasks"
          element={
            <ProtectedRoute>
              <Tasks />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;