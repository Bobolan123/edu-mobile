import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '../contexts/AuthContext';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { storage, StorageKeys } from '../utils/storage';

export default function Index() {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    async function checkOnboarding() {
      try {
        const onboardingCompleted = await storage.getItem(StorageKeys.ONBOARDING_COMPLETED);

        if (!onboardingCompleted) {
          router.replace('/onboarding');
        } else if (user) {
          router.replace('/my-learning');
        } else {
          router.replace('/login');
        }
      } catch (error) {
        console.error('Error checking onboarding status:', error);
        router.replace('/onboarding');
      }
    }

    if (!isLoading) {
      checkOnboarding();
    }
  }, [user, isLoading, router]);

  return <LoadingSpinner message="Loading..." />;
}
