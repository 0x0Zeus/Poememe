import Hero from "@/components/Home/Hero"
import LatestNews from "@/components/Home/LatestNews"
import Music from "@/components/Home/Music"
import Poetry from "@/components/Home/Poetry"
import Posts from "@/components/Home/Posts"

const HomePage = () => {
  return (
    <div className="font-inter">
      <Hero />
      <Music />
      <Poetry />
      <LatestNews />
      <Posts />
    </div>
  )
}

export default HomePage