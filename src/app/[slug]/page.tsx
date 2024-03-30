import { Metadata, ResolvingMetadata } from 'next';
import Image from 'next/image';
// import { TeamMember } from '@/types/TeamMember';
import { teamMembers } from '@/data/teamMembers';

type Props = {
  params: { slug: string };
};

export async function generateMetadata(
  { params }: Props): Promise<Metadata> {
  const { slug } = params;
  const member = teamMembers.find((member) => member.slug === slug);

  if (!member) {
    return {
      title: 'Member Not Found',
    };
  }

  return {
    title: member.name,
    openGraph: {
      images: [member.image],
    },
  };
}

export default function Page({ params }: Props) {
  const { slug } = params;
  const member = teamMembers.find((member) => member.slug === slug);

  if (!member) {
    return <div>Member Not Found</div>;
  }

  return (
    <div>
      <h1>{member.name}</h1>
      <Image src={member.image} alt={member.imageAlt} width={400} height={400} />
      <p>{member.role}</p>
      {/* Add more details about the team member */}
    </div>
  );
}