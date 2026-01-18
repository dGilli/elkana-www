import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { Offices } from '@/components/Offices'

export function ContactSection() {
    return (
        <Container className="mt-24 sm:mt-32 lg:mt-40">
            <FadeIn className="-mx-6 rounded-4xl bg-neutral-950 px-6 py-20 sm:mx-0 sm:py-32 md:px-12">
                <div className="mx-auto max-w-4xl">
                    <div className="max-w-xl">
                        <h2 className="font-display text-3xl font-medium text-balance text-white sm:text-4xl">
                            Plan Your Perfect Retreat!
                        </h2>
                        <div className="mt-6 flex">
                            <Button href="/contact" invert>
                                Book now
                            </Button>
                        </div>
                        <div className="mt-10 border-t border-white/10 pt-10">
                            <h3 className="font-display text-base font-semibold text-white">
                                Location & Directions
                            </h3>
                            <div
                                className="mt-6 grid grid-cols-1 gap-8 text-white sm:grid-cols-2"
                            >
                                <div
                                    className="text-sm not-italic text-neutranl-300"
                                >
                                    <strong className="text-white">
                                        2 Hours north of Windhoek near Hochfeld
                                    </strong>
                                    <br />
                                    We place great importance on privacy, exact location details upon booking.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </FadeIn>
        </Container>
    )
}
