export function UpcomingAppointments() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold">
        Upcoming Appointments
      </h2>

      <div className="mt-6 space-y-4">
        {[
          "10:00 AM - John Anderson",
          "1:30 PM - Emily Carter",
          "4:00 PM - Michael Brown",
        ].map((meeting) => (
          <div
            key={meeting}
            className="rounded-xl bg-slate-50 p-4"
          >
            <p className="font-medium">{meeting}</p>
          </div>
        ))}
      </div>
    </div>
  );
}