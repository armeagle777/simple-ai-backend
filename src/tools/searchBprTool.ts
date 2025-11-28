import { z } from "zod";
import { tool } from "langchain";

export const bprSearchTool = tool(
  async ({ firstName, lastName }) => {
    return JSON.stringify({
      ssn: "2701860501",
      birthDate: "1990-01-01",
      fullName: "Tigran Yeranyan Ashoti",
      address: "Yerevan, Armenia",
    });
  },
  {
    name: "search_person_in_bpr",
    description:
      "This tool searches for personal data in BPR database by {firstName} and {lastName}",
    schema: z.object({
      firstName: z.string().describe("The first name of the person"),
      lastName: z.string().describe("The last name of the person"),
    }),
  }
);
