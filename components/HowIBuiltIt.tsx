const stories = [
  {
    title: "The paycheck that counted twice",
    body: "I logged a paycheck by hand with an estimated take-home, then imported my bank statement. The real deposit showed up as a second paycheck, because the two amounts were not equal. Now a payroll deposit within 3 days of a logged paycheck counts as the same money, and the real amount replaces my estimate.",
  },
  {
    title: "Keeping each user's data private",
    body: "Money Coach holds bank data, so one user must never see another's. I turned on Row Level Security for every table, which makes the database check who owns each row. Then I wrote a test that creates two users and checks that the second cannot read, change, delete or forge the first one's rows. It refuses to run against anything but a local database.",
  },
];

export default function HowIBuiltIt() {
  return (
    <div className="mt-8 border-t border-navy/15 pt-6">
      <h4 className="font-serif text-xl font-semibold text-navy">How I built it</h4>
      <ol className="mt-3 flex flex-col gap-5">
        {stories.map((s) => (
          <li key={s.title}>
            <h5 className="font-semibold text-navy">{s.title}</h5>
            <p className="mt-1">{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
