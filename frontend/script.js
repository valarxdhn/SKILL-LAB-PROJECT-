// VoltCharge visual prototype. No network or booking requests are made.
function createHeroAnimation() {

    const hero =
        document.querySelector(
            ".hero"
        );


    if (!hero) {
        return;
    }


    // Prevent duplicate animation
    if (
        hero.querySelector(
            ".hero-live-effects"
        )
    ) {

        return;
    }


    const effects =
        document.createElement(
            "div"
        );


    effects.className =
        "hero-live-effects";


    // =================================================
    // PARTICLES
    // =================================================

    for (
        let i = 0;
        i < 22;
        i++
    ) {

        const particle =
            document.createElement(
                "span"
            );


        particle.className =
            "live-particle";


        particle.style.left =
            `${Math.random() * 100}%`;


        particle.style.top =
            `${35 + Math.random() * 65}%`;


        particle.style.setProperty(
            "--duration",
            `${4 + Math.random() * 5}s`
        );


        particle.style.setProperty(
            "--delay",
            `${Math.random() * 6}s`
        );


        particle.style.setProperty(
            "--move-x",
            `${-60 + Math.random() * 120}px`
        );


        effects.appendChild(
            particle
        );
    }


    // =================================================
    // FLOATING LEAVES
    // =================================================

    for (
        let i = 0;
        i < 7;
        i++
    ) {

        const leaf =
            document.createElement(
                "span"
            );


        leaf.className =
            "live-leaf";


        leaf.style.left =
            `${Math.random() * 95}%`;


        leaf.style.top =
            `${35 + Math.random() * 60}%`;


        leaf.style.setProperty(
            "--duration",
            `${7 + Math.random() * 6}s`
        );


        leaf.style.setProperty(
            "--delay",
            `${Math.random() * 7}s`
        );


        leaf.style.setProperty(
            "--move-x",
            `${-100 + Math.random() * 200}px`
        );


        effects.appendChild(
            leaf
        );
    }


    // =================================================
    // ELECTRICITY ORB
    // =================================================

    const electricityOrb =
        document.createElement(
            "div"
        );


    electricityOrb.className =
        "live-orb";


    electricityOrb.style.top =
        "13%";


    electricityOrb.style.left =
        "48%";


    electricityOrb.innerHTML =
        "<span>ϟ</span>";


    effects.appendChild(
        electricityOrb
    );


    // =================================================
    // BATTERY ORB
    // =================================================

    const batteryOrb =
        document.createElement(
            "div"
        );


    batteryOrb.className =
        "live-orb";


    batteryOrb.style.right =
        "25%";


    batteryOrb.style.bottom =
        "18%";


    batteryOrb.style.animationDelay =
        "1.5s";


    batteryOrb.innerHTML =
        "<span>▣</span>";


    effects.appendChild(
        batteryOrb
    );


    // =================================================
    // LOCATION ORB
    // =================================================

    const locationOrb =
        document.createElement(
            "div"
        );


    locationOrb.className =
        "live-orb";


    locationOrb.style.left =
        "37%";


    locationOrb.style.bottom =
        "12%";


    locationOrb.style.width =
        "70px";


    locationOrb.style.height =
        "70px";


    locationOrb.style.animationDelay =
        "0.8s";


    locationOrb.innerHTML =
        "<span>⌖</span>";


    effects.appendChild(
        locationOrb
    );


    // =================================================
    // DOT GRID
    // =================================================

    const dotGrid =
        document.createElement(
            "div"
        );


    dotGrid.className =
        "live-dot-grid";


    dotGrid.style.right =
        "8%";


    dotGrid.style.top =
        "27%";


    effects.appendChild(
        dotGrid
    );


    // =================================================
    // ROTATING RING
    // =================================================

    const ring =
        document.createElement(
            "div"
        );


    ring.className =
        "live-ring";


    ring.style.right =
        "7%";


    ring.style.bottom =
        "23%";


    effects.appendChild(
        ring
    );


    // =================================================
    // ENERGY WAVE
    // =================================================

    const wave =
        document.createElement(
            "div"
        );


    wave.className =
        "energy-wave";


    wave.style.left =
        "-5%";


    wave.style.bottom =
        "8%";


    effects.appendChild(
        wave
    );


    const wave2 =
        document.createElement(
            "div"
        );


    wave2.className =
        "energy-wave";


    wave2.style.left =
        "8%";


    wave2.style.bottom =
        "5%";


    wave2.style.opacity =
        "0.22";


    wave2.style.animationDelay =
        "1.5s";


    effects.appendChild(
        wave2
    );


    // Add effects to hero
    hero.prepend(
        effects
    );


    // =================================================
    // MOUSE PARALLAX
    // =================================================

    hero.addEventListener(
        "mousemove",
        event => {

            const rect =
                hero.getBoundingClientRect();


            const x =
                (
                    event.clientX -
                    rect.left
                ) /
                rect.width -
                0.5;


            const y =
                (
                    event.clientY -
                    rect.top
                ) /
                rect.height -
                0.5;


            const orbs =
                effects.querySelectorAll(
                    ".live-orb"
                );


            orbs.forEach(
                (orb, index) => {

                    const strength =
                        8 + index * 3;


                    orb.style.transform =
                        `translate(
                            ${x * strength}px,
                            ${y * strength}px
                        )`;
                }
            );


            const particles =
                effects.querySelectorAll(
                    ".live-particle"
                );


            particles.forEach(
                (particle, index) => {

                    const strength =
                        2 + (index % 5);


                    particle.style.marginLeft =
                        `${x * strength}px`;
                }
            );
        }
    );


    // =================================================
    // RESET PARALLAX
    // =================================================

    hero.addEventListener(
        "mouseleave",
        () => {

            const orbs =
                effects.querySelectorAll(
                    ".live-orb"
                );


            orbs.forEach(
                orb => {

                    orb.style.transform =
                        "";
                }
            );
        }
    );


    console.log(
        "VOLTCHARGE live hero animation loaded."
    );
}

document.addEventListener('DOMContentLoaded', createHeroAnimation);
