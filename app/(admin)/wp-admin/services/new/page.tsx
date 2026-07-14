import ServiceForm from "@/components/admin/ServiceForm";

export default function NewServicePage() {
  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-serif tracking-tight text-foreground">Create Service</h1>
        <p className="text-muted-foreground text-lg">Add a new treatment or service to your clinic.</p>
      </div>

      <ServiceForm />
    </div>
  );
}
