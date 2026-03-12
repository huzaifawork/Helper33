import { supabase } from '@/lib/supabaseClient';

export const base44 = {
    auth: {
        me: async () => {
            const { data } = await supabase.auth.getSession();
            return data?.session?.user || null;
        },
        logout: async () => {
            await supabase.auth.signOut({ scope: 'local' });
            localStorage.clear();
            sessionStorage.clear();
        },
        redirectToLogin: () => { window.location.href = '/login'; }
    },
    appLogs: {
        logUserInApp: async (pageName) => { }
    },
    entities: {
        Query: {}
    },
    agents: {
        getWhatsAppConnectURL: (agentId) => `https://wa.me/?text=${encodeURIComponent(`Connect with ${agentId} agent`)}`,
        subscribeToConversation: (conversationId, callback) => {
            // Return an unsubscribe function stub
            return () => { };
        }
    },
    integrations: {
        Core: {}
    },
    functions: {
        invoke: async (functionName, payload) => ({ data: null })
    }
};
