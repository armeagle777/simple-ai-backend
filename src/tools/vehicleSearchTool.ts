import { z } from "zod";
import { tool } from "langchain";

export const vehicleSearchTool = tool(
  async (query) => {
    console.log("QUERY<<>>>>>>>>", query);
    return JSON.stringify({
      vehicleRegistrationNumber: "33NN777",
      makeDate: "1999-11-01",
      holderName: "Tigran Yeranyan Ashoti",
      address: "Yerevan, Armenia",
    });
  },
  {
    name: "search_vehicles_in_database",
    description:
      "This tool searches for person's vehicle information in database by {ssn}. If User hasn't provided {ssn}, You can find it useing **search_person_in_bpr** tool, get {ssn} and pass it to  **search_vehicles_in_database** tool",
    schema: z.object({
      firstName: z.string().describe("The first name of the person"),
      lastName: z.string().describe("The last name of the person"),
      ssn: z.string().describe("The social security number of the person"),
    }),
  }
);
