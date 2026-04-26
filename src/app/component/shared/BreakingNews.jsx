
import Marquee from 'react-fast-marquee'
const news = [
    {
        "id": 1,
        "category": "Breaking",
        "headline": "Global Leaders Gather for Emergency Climate Summit in Geneva",
        "time": "2 min ago"
    },
    {
        "id": 2,
        "category": "Tech",
        "headline": "OpenAI Unveils New Model Capable of Real-Time Video Generation",
        "time": "15 min ago"
    },
    {
        "id": 3,
        "category": "Finance",
        "headline": "S&P 500 Hits Record High Amid Strong Quarterly Earnings Reports",
        "time": "28 min ago"
    },
    {
        "id": 4,
        "category": "Breaking",
        "headline": "Major Earthquake Strikes Southern Japan, Tsunami Warning Issued",
        "time": "34 min ago"
    },
    {
        "id": 5,
        "category": "Sports",
        "headline": "Brazil Defeats Argentina 3-1 in Copa América Final Thriller",
        "time": "1 hr ago"
    },
    {
        "id": 6,
        "category": "Politics",
        "headline": "EU Parliament Passes Landmark AI Regulation Bill with Wide Majority",
        "time": "1 hr ago"
    },
    {
        "id": 7,
        "category": "Health",
        "headline": "WHO Declares New Respiratory Virus a Public Health Emergency",
        "time": "2 hrs ago"
    },
    {
        "id": 8,
        "category": "Tech",
        "headline": "Apple Announces foldable iPhone Launch Date for Later This Year",
        "time": "2 hrs ago"
    },
    {
        "id": 9,
        "category": "Science",
        "headline": "NASA Confirms Discovery of Water Ice Deposits Near Mars South Pole",
        "time": "3 hrs ago"
    },
    {
        "id": 10,
        "category": "Business",
        "headline": "Amazon Acquires AI Startup for Reported $4.2 Billion in Cash Deal",
        "time": "3 hrs ago"
    },
    {
        "id": 11,
        "category": "World",
        "headline": "Peace Talks Resume Between Conflicting Nations Brokered by UN",
        "time": "4 hrs ago"
    },
    {
        "id": 12,
        "category": "Entertainment",
        "headline": "Cannes Film Festival Announces Surprise Palme d'Or Winner",
        "time": "5 hrs ago"
    }
]
export default async function BreakingNews() {

    return (
        <div className='flex justify-between items-center px-4 py-2 container mx-auto  bg-gray-200 gap-4'>
            <button className='btn bg-pink-400'>Breaking News</button>
            <Marquee pauseOnHover={true} >
                {
                    news.map((item) => (
                        <div key={item.id} className='flex gap-4 items-center'>

                            <span className='px-4'>{item.headline}</span>
                        </div>
                    ))
                }
            </Marquee>
        </div>
    )
}
