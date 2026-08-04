import { TripProvider } from "@/app/components/TripContext";
import { FuelProvider } from "@/app/components/FuelContext";
import { LegsProvider } from "@/app/components/LegsContext";
import { LocationProvider } from "@/app/components/LocationContext";
import { NextLegProvider } from "@/app/components/NextLegContext";
import { RouteHeatProvider } from "@/app/components/RouteHeatContext";
import ErrorBoundary from "@/app/components/ErrorBoundary";
import Planner from "@/app/components/Planner";

export default function Home() {
  return (
    <ErrorBoundary>
      <TripProvider>
        <FuelProvider>
          <LegsProvider>
            <RouteHeatProvider>
              <LocationProvider>
                <NextLegProvider>
                  <Planner />
                </NextLegProvider>
              </LocationProvider>
            </RouteHeatProvider>
          </LegsProvider>
        </FuelProvider>
      </TripProvider>
    </ErrorBoundary>
  );
}
