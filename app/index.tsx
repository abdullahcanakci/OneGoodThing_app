import { useFlag } from "@/stores/flagStore";
import { Redirect } from "expo-router";

export default function Index() {
  const onboardingCompleted = useFlag('onboardingCompleted')

  const redirect = onboardingCompleted ? '/landing' : '/onboarding'
  
  return (
    <Redirect href={redirect} />
  )
}