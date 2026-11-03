import { TripProvider } from "@/app/components/TripContext";
import { FuelProvider } from "@/app/components/FuelContext";
import { LegsProvider } from "@/app/components/LegsContext";
import { LocationProvider } from "@/app/components/LocationContext";
import { NextLegProvider } from "@/app/components/NextLegContext";
import { RouteConditionsProvider } from "@/app/components/RouteConditionsContext";
import ErrorBoundary from "@/app/components/ErrorBoundary";
import Planner from "@/app/components/Planner";

export default function Home() {
  return (
    <ErrorBoundary>
      <TripProvider>
        <FuelProvider>
          <LegsProvider>
            <RouteConditionsProvider>
              <LocationProvider>
                <NextLegProvider>
                  <Planner />
                </NextLegProvider>
              </LocationProvider>
            </RouteConditionsProvider>
          </LegsProvider>
        </FuelProvider>
      </TripProvider>
    </ErrorBoundary>
  );
}
