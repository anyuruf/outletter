import { useEffect,  useState } from "react";


export function useAutoplay(carouselApi :any ) {
    const [isPlaying, setIsPlaying] = useState(true);

    useEffect(() => {
        if (!carouselApi) return;

        const handlePlay = () => setIsPlaying(true);
        const handleStop = () => setIsPlaying(false);

        carouselApi
            .on("autoplay:play", handlePlay)
            .on("autoplay:stop", handleStop);

        return () => {
            carouselApi
                .off("autoplay:play", handlePlay)
                .off("autoplay:stop", handleStop);
        };
    }, [carouselApi]);

    return {
        isPlaying,
        setIsPlaying,
    };
}
