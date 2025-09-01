import Link from 'next/link'


export default function Home(){
return (
<div className="min-h-screen flex flex-col items-center justify-center p-6">
<h1 className="text-3xl font-bold mb-6">School App</h1>
<div className="space-x-4">
<div><Link href="/addSchool">Add School</Link></div><br /><br />
<div><Link href="/showSchools">Show Schools</Link></div>
</div>
</div>
)
}