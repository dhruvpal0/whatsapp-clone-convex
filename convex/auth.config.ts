const authConfig = {
    providers: [
        {
            domain: "https://inspired-warthog-72.clerk.accounts.dev/",
            applicationID: "convex",
        },
    ],
};
export default authConfig;

// export default {
//   providers: [
//     {
//       domain: process.env.VITE_CLERK_FRONTEND_API_URL,
//       applicationID: "convex",
//     },
//   ]
// };