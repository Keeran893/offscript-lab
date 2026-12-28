
import Card from '../ui/Card';

interface Feature {
  title: string;
  description: string;
  icon?: string;
}

interface FeaturesProps {
  heading: string;
  description?: string;
  features: Feature[];
  columns?: 2 | 3 | 4;
}

export default function Features({
  heading,
  description,
  features,
  columns = 3,
}: FeaturesProps) {
  const columnStyles = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-2 lg:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <section className="px-6 py-24 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">
            {heading}
          </h2>

          {description && (
            <p className="mt-4 text-neutral-500 text-lg">
              {description}
            </p>
          )}
        </div>

        <div className={`grid grid-cols-1 ${columnStyles[columns]} gap-6`}>
          {features.map((feature, index) => (
            <Card key={`${feature.title}-${index}`} shadow="sm" padding="lg">
              {feature.icon && (
                <div className="text-3xl mb-5">
                  {feature.icon}
                </div>
              )}

              <h3 className="text-xl font-semibold text-neutral-900">
                {feature.title}
              </h3>

              <p className="mt-3 text-neutral-500 leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
