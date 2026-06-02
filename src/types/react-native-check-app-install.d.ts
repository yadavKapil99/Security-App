declare module "react-native-check-app-install" {
  export const AppInstalledChecker: {
    isAppInstalled(packageName: string): Promise<boolean>;
    isAppInstalledAndroid(packageName: string): Promise<boolean>;
    checkURLScheme(scheme: string): Promise<boolean>;
  };

  export function CheckPackageInstallation(
    packageName: string
  ): Promise<boolean>;
}