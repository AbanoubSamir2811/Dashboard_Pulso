import hero1 from '../../../../assets/hero-1.png'

function DoctorsArtichle() {
  return (
    <div className="container mx-auto px-4 sm:mb-96 md:mb-10 buttons">
        <h1 className="py-3 px-4 mx-2 mb-2 text-4xl font-bold tracking-tight text-gray-900 dark:text-white">Doctor’s Articles</h1>
        <div className="grid md:grid-cols-3 lg:grid-cols-3 sm:grid-cols-1 gap-4 w-full mb-4">
            

            <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
                <a href="#">
                    <img className="rounded-t-lg" src={hero1} alt="" />
                </a>
                <div className="p-5">
                    <a href="#">ORTHODONTICS</a>
                    <a href="#" className="mb-2 pb-3">
                        <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Clear Aligner Braces vs Traditional Braces</h5>
                    </a>
                    <hr/>
                    <a href="#">read more</a>
                </div>
            </div>

            <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
                <a href="#">
                    <img className="rounded-t-lg" src={hero1} alt="" />
                </a>
                <div className="p-5">
                    <a href="#">ORTHODONTICS</a>
                    <a href="#" className="mb-2 pb-3">
                        <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Clear Aligner Braces vs Traditional Braces</h5>
                    </a>
                    <hr/>
                    <a href="#">read more</a>
                </div>
            </div>

            <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
                <a href="#">
                    <img className="rounded-t-lg" src={hero1} alt="" />
                </a>
                <div className="p-5">
                    <a href="#">ORTHODONTICS</a>
                    <a href="#" className="mb-2 pb-3">
                        <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Clear Aligner Braces vs Traditional Braces</h5>
                    </a>
                    <hr/>
                    <a href="#">read more</a>
                </div>
            </div>
        </div>
    </div>
  )
}

export default DoctorsArtichle