import { useEffect, useState } from 'react';
import { dashboardApi } from '../api/services/dashboard';
import type { Profile } from '../types';

export const useProfileData = () => {
    const [profile, setProfile] = useState<Profile | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        const loadProfile = async () => {
            try {
                setError(null);
                const profileRes = await dashboardApi.getProfile();

                if (!isMounted) {
                    return;
                }

                setProfile(profileRes);
            } catch (error) {
                console.error('Failed to load profile', error);

                if (isMounted) {
                    setError(
                        error instanceof Error
                            ? error.message
                            : 'Failed to load profile'
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadProfile();

        return () => {
            isMounted = false;
        };
    }, []);

    return {
        profile,
        loading,
        error
    };
};
