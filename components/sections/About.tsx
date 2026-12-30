import React, { ElementType } from 'react'
import Image, { StaticImageData } from 'next/image'
import Picture from '@/public/images/my-pictureEditedUse.png'
import BackgroundLayout from '../ui/layout'
import Link from 'next/link'
import RoleLoop from '../motions/RoleLoop'
import Download from '@/public/images/resumeDownload.png'
import { FaCode, FaGraduationCap, FaMap } from 'react-icons/fa'
import { FaEarthAfrica } from 'react-icons/fa6'

type ContentType = {
  icon: ElementType,
  word: string
}

const content: ContentType[] = [
  // {
  //   icon: FaMap,
  //   word: "Nigeria"
  // },
  {
    icon: FaEarthAfrica,
    word: "English"
  },
  {
    icon: FaCode,
    word: "Frontend Developer"
  },
  {
    icon: FaGraduationCap,
    word: "Bells University of Technology"
  },
]


const About = () => {
  return (
    <div className='pt-3 md:pt-0 select-none '>
      <BackgroundLayout>

        {/* {MY PICTURE, OTHER DETAILS, FIRST SECTION } */}

        <section className='w-full p-5'>
          <section className='mb-8 lg:mb-4 flex gap-3 h-[120px]'>
            <div className=''>
              <Image src={Picture} width={120} height={120} alt='My picture' className='rounded-2xl md:w-[160px] md:h-fit w-[200px] h-full' />
            </div>
            <div className=' flex flex-col space-y-2 w-full'>
              <div className='md:flex justify-between items-center'>
                <div className='flex items-center w-fit gap-2 px-3 py-1 rounded-full bg-[#191919]'>
                  <div className='w-2 h-2 bg-green-600 rounded-full'></div>
                  <p className='text-sm'>available to work</p>
                </div>


                {/* {RESUME POSITION IN DESKTOP VIEW} */}
                <div className='hidden md:flex gap-2 items-center'>
                  <p>Resume</p>
                  <Link href={'/resume.pdf'} className="">
                    <div className='hover:cursor-pointer'>
                      <Image src={Download} alt='Download my resume' />
                    </div>
                  </Link>
                </div>
              </div>
              <p className='font-bold text-xl'>Sam-Ashimi Aderinsola</p>
              <div>I&apos;m a <span className='text-[#916CE7]'><RoleLoop /></span></div>
            </div>
          </section>


          {/* {SECOND SECTION} */}
          {/* <section className="gap-2 px-3 py-4 rounded-xl bg-[#1A1A1A] space-y-1 mb-8 lg:mb-4">
            {content.map((c, index) => {
              const Icon = c.icon
              return (
                <div
                  key={index}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1B1B1B]"
                >

                  <Icon color='#916CE7' />
                  <p className="text-sm leading-none">{c.word}</p>
                </div>
              )
            })}
          </section> */}


          {/* {THIRD SECTION} */}
          <section className='space-y-4 lg:space-y-0'>
            <div className='flex justify-between gap-4'>
              <Link href={'https://www.linkedin.com/in/aderinsola-sam-ashimi/'} className="flex-1"><button className='w-full text-center py-5 rounded-xl bg-[#1F1F1F]'>LinkedIn</button></Link>
              <Link href={'https://github.com/Derin-09'} className="flex-1"><button className='w-full text-center py-5 rounded-xl bg-[#1F1F1F]'>Github</button></Link>
            </div>

            {/* {RESUME POSITION IN MOBILE VIEW} */}
            <Link href={'/resume.pdf'} className="flex-1 md:hidden"><button className='text-center w-full py-5 rounded-xl bg-[#1F1F1F]'>Resume</button></Link>
          </section>


          <section className="gap-2 px-3 py-4 rounded-xl bg-[#1A1A1A] space-y-1 mb-8 lg:mb-4 max-h-[240px] overflow-y-auto scrollbar-hide mt-3">
            Frontend Engineer with 4+ years of experience  designing and building scalable, responsive web applications
            using React, Next.js, TypeScript, and Tailwind. Proven expertise in translating complex UI/UX designs into
            performant, reusable components, integrating RESTful APIs, and optimizing for cross-platform usability.
            <p></p>
          </section>
        </section>
      </BackgroundLayout>
    </div>
  )
}

export default About