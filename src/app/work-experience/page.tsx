import Container from '@/components/common/Container';
import { ExperienceList } from '@/components/experience/ExperienceList';
import { Separator } from '@/components/ui/separator';
import { experiences } from '@/config/Experience';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { Metadata } from 'next';
import { Robots } from 'next/dist/lib/metadata/types/metadata-types';

export const metadata: Metadata = {
  ...getMetadata('/work-experience'),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  } as Robots,
};

const careerHighlights = [
  { value: String(experiences.length), label: 'Industry experiences' },
  { value: '100+', label: 'Repositories monitored' },
  { value: '173', label: 'Projects evaluated' },
  { value: '4.3×', label: 'CI failure classification speedup' },
];

export default function WorkExperiencePage() {
  return (
    <Container className="py-16">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            Work Experience
          </h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
            My professional journey across DevOps, DevSecOps, cloud
            infrastructure, and platform engineering — building scalable
            systems, intelligent automation, and secure software delivery
            solutions.
          </p>
        </div>

        {/* Career Highlights */}
        <section className="space-y-4">
          <h2 className="text-secondary text-center text-xs font-semibold tracking-widest uppercase">
            Career Highlights
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {careerHighlights.map((highlight) => (
              <div
                key={highlight.label}
                className="tag-inner-shadow border-border flex flex-col items-center justify-center rounded-md border bg-black/[0.02] px-3 py-5 text-center dark:bg-white/[0.03]"
              >
                <span className="text-3xl font-bold tabular-nums sm:text-4xl">
                  {highlight.value}
                </span>
                <span className="text-secondary mt-1.5 text-xs sm:text-sm">
                  {highlight.label}
                </span>
              </div>
            ))}
          </div>
          <p className="text-center text-sm font-semibold">
            Government of Canada Secret Security Clearance
          </p>
        </section>

        <Separator />

        {/* Work Experiences */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">
              All Experiences
              {experiences.length > 0 && (
                <span className="text-muted-foreground ml-2 text-sm font-normal">
                  ({experiences.length}{' '}
                  {experiences.length === 1 ? 'experience' : 'experiences'})
                </span>
              )}
            </h2>
          </div>

          <ExperienceList experiences={experiences} />
        </div>
      </div>
    </Container>
  );
}
