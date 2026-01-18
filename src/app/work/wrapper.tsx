import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { GrayscaleTransitionImage } from '@/components/GrayscaleTransitionImage'
import { MDXComponents } from '@/components/MDXComponents'
import { PageIntro } from '@/components/PageIntro'
import { PageLinks } from '@/components/PageLinks'
import { RootLayout } from '@/components/RootLayout'
import { type CaseStudy, type MDXEntry, loadCaseStudies } from '@/lib/mdx'

export default async function CaseStudyLayout({
    caseStudy,
    children,
}: {
    caseStudy: MDXEntry<CaseStudy>
    children: React.ReactNode
}) {
    return (
        <RootLayout>
            <article className="mt-24 sm:mt-32 lg:mt-40">
                <header>
                    <PageIntro
                        eyebrow="Amenities"
                        title={caseStudy.title}
                        centered
                    >
                        <p>{caseStudy.description}</p>
                    </PageIntro>

                    {caseStudy.image.src &&
                        <FadeIn>
                            <div className="mt-24 max-w-304 mx-auto border-t border-neutral-200 bg-white/50 sm:mt-32 lg:mt-40">
                                <GrayscaleTransitionImage
                                    {...caseStudy.image}
                                    quality={90}
                                    className="w-full"
                                    sizes="(min-width: 1216px) 76rem, 100vw"
                                    priority
                                />
                            </div>
                        </FadeIn>
                    }
                </header>

                <Container className="mt-24 sm:mt-32 lg:mt-40">
                    <FadeIn>
                        <MDXComponents.wrapper>
                            {children}
                        </MDXComponents.wrapper>
                    </FadeIn>
                </Container>
            </article>

            <ContactSection />
        </RootLayout>
    )
}
