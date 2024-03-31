import { Metadata } from 'next';
import Image from 'next/image';
import { TeamMember } from '@/types/TeamMember';
import { teamMembers } from '@/data/teamMembers';

function getMemberBySlug(slug: string): TeamMember | undefined {
  return teamMembers.find((member) => member.slug === slug);
}

// check pattern of other metadata uses and change accordingly... ex. events page

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const member = getMemberBySlug(params.slug);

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
  const member = getMemberBySlug(params.slug);

  if (!member) {
    return <div>Member Not Found</div>;
  }

  return (
    <article>
      <h1>{member.name}</h1>
      <Image src={member.image} alt={member.imageAlt} width={400} height={400} />
      <p>{member.role}</p>
      {/* Add more details about the team member */}
    </article>
  );
}