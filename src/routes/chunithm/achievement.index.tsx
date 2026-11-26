import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/chunithm/achievement/")({
    component: RouteComponent,
});

function RouteComponent() {
    return (
        <div className="text-center font-bold text-4xl">
            (Hopefully) Coming soon!
        </div>
    );
}
