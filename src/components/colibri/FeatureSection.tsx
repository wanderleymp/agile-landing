import { CheckCircle2 } from 'lucide-react';

interface FeatureItem {
    title: string;
    description: string;
}

interface FeatureSectionProps {
    title: string;
    description?: string;
    features: FeatureItem[];
    reversed?: boolean;
    imageSrc?: string; // Placeholder for now, can be used later
}

export default function FeatureSection({
    title,
    description,
    features,
    reversed = false,
    imageSrc
}: FeatureSectionProps) {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className={`flex flex-col lg:flex-row items-center gap-12 ${reversed ? 'lg:flex-row-reverse' : ''}`}>

                    {/* Content */}
                    <div className="flex-1">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            {title}
                        </h2>
                        {description && (
                            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                {description}
                            </p>
                        )}

                        <div className="space-y-6">
                            {features.map((feature, index) => (
                                <div key={index} className="flex gap-4">
                                    <CheckCircle2 className="text-laranja-energia shrink-0 mt-1" size={24} />
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Image / Visual */}
                    <div className="flex-1 w-full">
                        <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl bg-gray-100">
                            {/* Placeholder for image */}
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-400">
                                {imageSrc ? (
                                    <img src={imageSrc} alt={title} className="w-full h-full object-cover" />
                                ) : (
                                    <span>Imagem Ilustrativa</span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
