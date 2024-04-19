import { Metadata } from 'next';
import Image from 'next/image';
import { Suspense } from 'react';
import { TeamMember } from '@/types/TeamMember';
import { teamMembers } from '@/data/team/teamMembers';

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
      // Could display the bio image as the open graph image
      // display more open graph data?
    },
  };
}

export default function Page({ params }: Props) {
  const member = getMemberBySlug(params.slug);

  if (!member) {
    return <div>Member Not Found</div>;
  }

  return (
    <article className="bg-blue-300 dark:bg-blue-950 flex justify-center">
      <Suspense fallback={<p>Loading...</p>}>
        {/* Display the bio image with a full size it needs to be huge and readable */}
        {/* Maybe not as big as it is or was... Discuss the blurriness of it... */}
        {/* Convert to a high res file type? */}
        <Image
          src={member.bio}
          alt={member.imageAlt}
          width={800}
          height={800}
        />
      </Suspense>
    </article>
  );
}