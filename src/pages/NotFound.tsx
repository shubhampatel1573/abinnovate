import { AnimatedHeadline } from '../components/AnimatedHeadline';
import { ActionButton } from '../components/Button';

export function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 text-center space-y-6">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
          Error 404
        </span>
        <AnimatedHeadline
          lines={['Page not', 'found.']}
          className="text-[52px] sm:text-[68px] lg:text-[78px]"
        />
        <p className="text-[14px] text-[#666666] max-w-md mx-auto leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s bring you back to our studio work.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <ActionButton to="/" variant="black" icon="right">
            Back to Home
          </ActionButton>
          <ActionButton to="/projects" variant="outline" icon="right">
            Explore Projects
          </ActionButton>
        </div>
      </div>
    </section>
  );
}
