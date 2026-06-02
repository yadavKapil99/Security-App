import { Href, router } from 'expo-router';

export default function resetAndNavigate(url: Href) {
  if (router.canGoBack()) {
    router.dismissAll();
  }
  router.replace(url);
}