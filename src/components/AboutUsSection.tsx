import React from 'react';
import { BookOpen, Users } from 'lucide-react';
import { GROUP_MEMBER_PLACEHOLDERS, HOW_TO_USE_STEPS } from '../data/sampleBudget';

export const AboutUsSection: React.FC = () => {
  return (
    <div className="flex flex-col gap-8">
      {/* Intro Header */}
      <section className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-8 lg:p-10">
        <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900">
          About BaonBuddy
        </h2>
        <p className="mt-2.5 text-lg text-slate-800 leading-relaxed max-w-2xl">
          A simple daily allowance tracker for college students.
        </p>
      </section>

      {/* Simple Guide on How to Use BaonBuddy */}
      <section
        aria-label="How to Use BaonBuddy"
        className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-8 lg:p-10"
      >
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-6 h-6 text-blue-700 shrink-0" aria-hidden="true" />
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            How to Use BaonBuddy
          </h2>
        </div>
        <p className="text-base font-medium text-slate-800 mb-5">
          4 simple steps to get started.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {HOW_TO_USE_STEPS.map((item) => (
            <article
              key={item.step}
              className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-5 sm:p-6"
            >
              <span className="font-mono text-base font-bold text-blue-700">
                Step {item.step}
              </span>
              <h3 className="mt-1.5 text-xl font-display font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-base sm:text-lg text-slate-700 leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Group Members Placeholders */}
      <section
        aria-label="Our Group Members"
        className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-8 lg:p-10"
      >
        <div className="flex items-center gap-3 mb-2">
          <Users className="w-6 h-6 text-blue-700 shrink-0" aria-hidden="true" />
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Our Group Members
          </h2>
        </div>
        <p className="text-base font-medium text-slate-800 mb-5">
          Project team roster (placeholders).
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {GROUP_MEMBER_PLACEHOLDERS.map((member, index) => (
            <article
              key={member.id}
              className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-5 sm:p-6 flex items-start gap-4"
            >
              <div
                aria-hidden="true"
                className="w-14 h-14 rounded-2xl bg-slate-900 text-white font-display font-bold text-xl flex items-center justify-center shrink-0"
              >
                M{index + 1}
              </div>

              <div className="min-w-0">
                <h3 className="text-xl font-display font-bold text-slate-900">
                  {member.name}
                </h3>
                <p className="text-base font-bold text-blue-800 mt-0.5">
                  {member.role}
                </p>
                <p className="text-sm font-semibold text-slate-800 mt-0.5">
                  {member.section}
                </p>
                <p className="text-base text-slate-800 leading-relaxed mt-2.5">
                  {member.contribution}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
