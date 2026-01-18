import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { List, ListItem } from '@/components/List'
import { SectionIntro } from '@/components/SectionIntro'
import { StylizedImage } from '@/components/StylizedImage'
import { Testimonial } from '@/components/Testimonial'
import iconBed from '@/icons/bed.svg'
import logoBrightPath from '@/images/clients/bright-path/logo-light.svg'
import logoPhobiaDark from '@/images/clients/phobia/logo-dark.svg'
import imageGiraffe from '@/images/giraffe.jpg'
import imageInterior from '@/images/interior.jpg'
import { type CaseStudy, type MDXEntry, loadCaseStudies } from '@/lib/mdx'
import { RootLayout } from '@/components/RootLayout'

const clients = [
    ['Complete Privacy', null],
    ['Game Drives', null],
    ['Accomodation for 10', iconBed],
    ['Swimming Pool', null],
    ['Cozy Boma', null],
    ['Sundowner', null],
    ['Care packages', null],
    ['Large Carport', null],
]

function Offerings() {
    return (
        <div className="mt-24 rounded-4xl bg-neutral-950 py-20 sm:mt-32 sm:py-32 lg:mt-56">
            <Container>
                <FadeIn className="flex items-center gap-x-8">
                    <h2 className="text-center font-display text-sm font-semibold tracking-wider text-white sm:text-left">
                        Tailored Experiences: Discover Our Exclusive Offerings
                    </h2>
                    <div className="h-px flex-auto bg-neutral-800" />
                </FadeIn>
                <FadeInStagger faster>
                    <ul
                        role="list"
                        className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4"
                    >
                        {clients.map(([client, icon]) => (
                            <li key={client}>
                                <FadeIn>
                                    <div className="flex items-center space-x-2">
                                        {icon && (
                                            <div className="h-0">
                                                <Image
                                                    className="size-9 -translate-y-1/2"
                                                    src={icon}
                                                    alt={client}
                                                    unoptimized
                                                />
                                            </div>
                                        )}
                                        <p className="font-display text-lg font-semibold tracking-wider text-white">
                                            {client}
                                        </p>
                                    </div>
                                </FadeIn>
                            </li>
                        ))}
                    </ul>
                </FadeInStagger>
            </Container>
        </div>
    )
}

function CaseStudies({
    caseStudies,
}: {
    caseStudies: Array<MDXEntry<CaseStudy>>
}) {
    return (
        <>
            <SectionIntro
                title="Your Safari, Your Kitchen, A Self-Catering Escape!"
                className="mt-24 sm:mt-32 lg:mt-40"
            >
                <p>
                    Create your own rhythm of relaxation and adventure, explore
                    the breathtaking landscapes at your pace, and enjoy the
                    freedom to create your own journey.
                </p>
            </SectionIntro>
            <Container className="mt-16">
                <FadeInStagger className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {caseStudies.map((caseStudy) => (
                        <FadeIn key={caseStudy.href} className="flex">
                            <article className="relative flex w-full flex-col rounded-3xl ring-1 ring-neutral-950/5 transition hover:bg-amber-100/40">
                                <Link href={caseStudy.href}>
                                    <Image
                                        {...caseStudy.image}
                                        alt={caseStudy.client}
                                        className="w-full rounded-t-3xl object-cover"
                                        unoptimized
                                    />
                                    <div className="p-6 sm:p-8">
                                        <h3 className="mt-3 font-display text-2xl font-semibold text-neutral-950">
                                            {caseStudy.title}
                                        </h3>
                                        <p className="mt-4 text-base text-neutral-600">
                                            {caseStudy.description}
                                        </p>
                                    </div>
                                </Link>
                            </article>
                        </FadeIn>
                    ))}
                </FadeInStagger>
            </Container>
        </>
    )
}

function Services() {
    return (
        <>
            <SectionIntro
                eyebrow="Amenities"
                title="A Perfect Blend of Luxury, Leisure, and Nature."
                className="mt-24 sm:mt-32 lg:mt-40"
            >
                <p>
                    Our lodge provides a selection of thoughtfully designed
                    amenities to enhance your stay, ensuring comfort and
                    relaxation.
                </p>
            </SectionIntro>
            <Container className="mt-16">
                <div className="lg:flex lg:items-center lg:justify-end">
                    <div className="flex justify-center lg:w-1/2 lg:justify-end lg:pr-12">
                        <FadeIn className="w-135 flex-none lg:w-180">
                            <StylizedImage
                                src={imageInterior}
                                sizes="(min-width: 1024px) 41rem, 31rem"
                                className="justify-center lg:justify-end"
                            />
                        </FadeIn>
                    </div>
                    <List className="mt-16 lg:mt-0 lg:w-1/2 lg:min-w-132 lg:pl-4">
                        <ListItem title="Cozy Fire Pit">
                            Gather around the boma under the stars, sharing
                            stories and creating memories with loved ones in a
                            warm and inviting atmosphere.
                        </ListItem>
                        <ListItem title="Swimming Pool">
                            Take a refreshing dip while soaking in panoramic
                            views of the surrounding landscapes, merging
                            relaxation with the natural environment.
                        </ListItem>
                        <ListItem title="Outdoor Pizza Oven">
                            Unleash your culinary creativity with our rustic
                            pizza oven, perfect for crafting your own delicious
                            meals while enjoying the fresh air.
                        </ListItem>
                        <ListItem title="Private Patios">
                            Each accommodation includes a private patio, ideal
                            for sipping morning coffee or unwinding with a book
                            while taking in the serene surroundings.
                        </ListItem>
                    </List>
                </div>
            </Container>
        </>
    )
}

export const metadata: Metadata = {
    description:
        'We are a development studio working at the intersection of design and technology.',
}

export default async function Home() {
    let caseStudies = (await loadCaseStudies()).slice(0, 3)

    return (
        <RootLayout>
            <div className="absolute inset-x-0 -top-14 -z-20 h-[920px] bg-cover">
                <img
                    alt=""
                    src="https://images.unsplash.com/photo-1690989879221-f6c9933bc14c?fm=jpg&w=3000"
                    className="h-full w-full object-cover"
                />
            </div>
            <Container className="mt-24 sm:mt-32 md:mt-56">
                <FadeIn className="max-w-3xl">
                    <h1 className="font-display text-5xl font-medium tracking-tight text-balance text-neutral-950 sm:text-7xl">
                        Award-winning lodging in the heart of Namibia.
                    </h1>
                    <p className="mt-6 text-xl text-neutral-900">
                        Escape to our inviting self-catering lodge, nestled
                        amidst breathtaking landscapes where the horizon meets
                        the sky. Experience the perfect blend of comfort and
                        adventure.
                    </p>
                </FadeIn>
            </Container>

            <Offerings />

            <CaseStudies caseStudies={caseStudies} />

            <Testimonial
                className="mt-24 sm:mt-32 lg:mt-40"
                name="Some Bloke"
            >
                Our stay at the lodge was nothing short of magical. The
                self-driving safari let us explore at our own pace, and the
                architectural beauty of our accommodations took our breath away.
                We felt utterly at peace immersed in nature. Can't wait to
                return!"
            </Testimonial>

            <Services />

            <ContactSection />
        </RootLayout>
    )
}
