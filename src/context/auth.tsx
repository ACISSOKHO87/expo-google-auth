import { BASE_URL } from "@/utils/constants";
import {
    AuthError,
    AuthRequestConfig,
    DiscoveryDocument,
    makeRedirectUri,
    useAuthRequest,
} from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import * as React from "react";

WebBrowser.maybeCompleteAuthSession();

export type AuthUser = {
    id: string;
    email: string;
    name: string;
    picture?: string;
    given_name?: string;
    family_name?: string;
    email_verified?: boolean;
    provider?: string;
    expo?: number;
    cookieExpiration?: number; // Added for web cookie expiration tracking;
};
const AuthContext = React.createContext({
    user: null as AuthUser | null,
    signIn: () => {},
    signOut: () => {},
    // fetchWihtAuth?: async (url: string, options?: RequestInit) =>
    //     Promise.resolve(new Response()),
    isLoading: false,
    error: null as AuthError | null,
});

const config: AuthRequestConfig = {
    clientId: "google",
    scopes: ["openid", "profile", "email"],
    redirectUri: makeRedirectUri(),
};

const discovery: DiscoveryDocument = {
    authorizationEndpoint: `${BASE_URL}/api/auth/authorize`,

    tokenEndpoint: `${BASE_URL}/api/auth/token`,
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = React.useState<AuthUser | null>(null);
    const [isLoading, setIsLoading] = React.useState<boolean>(false);
    const [error, setError] = React.useState<AuthError | null>(null);

    const [request, response, promptAsync] = useAuthRequest(config, discovery);

    const signIn = async () => {
        try {
            if (!request) {
                console.log("no request");
                return;
            }
            await promptAsync();
        } catch (err) {
            console.log(err);
        }
    };
    const signOut = async () => {};
    const fetchWihtAuth = async (url: string, options?: RequestInit) => {};

    return (
        <AuthContext.Provider
            value={{
                user,
                signIn,
                signOut,
                // fetchWihtAuth,
                isLoading,
                error,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = React.useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
