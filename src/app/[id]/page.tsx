// Pass in the name as a prop
// the person should be the person from the team component


export default function page({ person }: { person: string }) {
    return (
        <div>
            {/* print out the id on the page */}
            <h1>{person}</h1>
            <h2>test</h2>
        </div>
    )
}
