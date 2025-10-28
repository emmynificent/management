// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "@/contexts/AuthContext";

// export default function Auth() {
//     const [isLogin, setIsLogin] = useState(true);
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [username, setUsername] = useState("");
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState<string | null>(null);
//     const { login, register, isAuthenticated } = useAuth();
//     const navigate = useNavigate();

//     useEffect(() => {
//         if (isAuthenticated) {
//             navigate("/dashboard");
//         }
//     }, [isAuthenticated, navigate]);

//     // 👈 FIX 1: Explicitly stop rendering the form when authenticated
//     if (isAuthenticated) {
//         return (
//             <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 px-4">
//                 <p className="text-xl text-foreground">Redirecting to Dashboard...</p>
//             </div>
//         );
//     }
//     // -------------------------------------------------------------

//     const handleSubmit = async (e: React.FormEvent) => {
//         e.preventDefault();
//         setError(null);
//         setLoading(true);

//         try {
//             if (isLogin) {
//                 await login(email, password);
//                 // navigate("/dashboard"); // 👈 This was removed in the previous step, which is correct.
//             } else {
//                 await register(username, email, password);
//                 await login(email, password);
//             }
//             setPassword("");
//         }
//         catch (err: any) {
//             const msg = err?.message ??
//                 (typeof err === "string" ? err : "An error occurred");
//             setError(msg);
//         }
//         finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 px-4">
//             {/* ... rest of your JSX form ... */}
//         </div>
//     );
// }

// // export default function Auth() {
// //     return (
// //         <div style={{ padding: 50, fontSize: 24, color: 'red', backgroundColor: 'yellow' }}>
// //             ✅ Auth Page Renders!
// //         </div>
// //     );
// // }

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

export default function Auth() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [username, setUsername] = useState("");
    const [loading, setLoading] = useState(false);
    const { login, register, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            navigate("/dashboard");
        }
    }, [isAuthenticated, navigate]);

    if (isAuthenticated) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p>Redirecting to Dashboard...</p>
            </div>
        );
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isLogin) {
                await login(email, password);
            } else {
                await register(username, email, password);
                await login(email, password);
            }
        } catch (err: any) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 px-4">
            <div className="w-full max-w-md space-y-8">
                <div className="text-center">
                    <h2 className="text-3xl font-bold">
                        {isLogin ? "Welcome Back" : "Create Account"}
                    </h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {!isLogin && (
                        <div>
                            <label className="block text-sm font-medium mb-2">Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-3 py-2 border rounded-md"
                                required
                            />
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium mb-2">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3 py-2 border rounded-md"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-3 py-2 border rounded-md"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-2 px-4 bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50"
                    >
                        {loading ? "Loading..." : isLogin ? "Sign In" : "Sign Up"}
                    </button>
                </form>

                <button
                    onClick={() => setIsLogin(!isLogin)}
                    className="w-full text-sm text-center hover:underline"
                >
                    {isLogin ? "Need an account? Sign up" : "Already have an account? Sign in"}
                </button>
            </div>
        </div>
    );
}