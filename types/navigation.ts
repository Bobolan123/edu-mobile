export type RootStackParamList = {
  index: undefined;
  onboarding: undefined;
  login: undefined;
  'my-learning/index': undefined;
  'my-learning/[courseId]': { courseId: string; enrollmentId: string };
  'profile/index': undefined;
  'profile/edit': undefined;
  'profile/password': undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
