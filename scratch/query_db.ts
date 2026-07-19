import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  console.log("Fetching detailed student info...")
  const users = await prisma.user.findMany({
    where: { role: "student" },
    include: { studentProfile: true }
  })

  users.forEach(u => {
    console.log(`\n========================================`)
    console.log(`User ID: ${u.id}`)
    console.log(`Name: ${u.name}`)
    console.log(`Email: ${u.email}`)
    console.log(`Phone: ${u.phone} (type: ${typeof u.phone})`)
    console.log(`RollNumber: ${u.rollNumber} (type: ${typeof u.rollNumber})`)
    
    const sp = u.studentProfile
    if (sp) {
      console.log(`StudentProfile ID: ${sp.id}`)
      console.log(`Department: ${sp.department} (type: ${typeof sp.department})`)
      console.log(`Batch: ${sp.batch} (type: ${typeof sp.batch})`)
      console.log(`Branch: ${sp.branch} (type: ${typeof sp.branch})`)
      console.log(`Location: ${sp.location} (type: ${typeof sp.location})`)
      console.log(`About: ${sp.about} (type: ${typeof sp.about})`)
      console.log(`CGPA: ${sp.cgpa} (type: ${typeof sp.cgpa})`)
      console.log(`Semester: ${sp.semester} (type: ${typeof sp.semester})`)
    } else {
      console.log(`No student profile!`)
    }
  })
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
