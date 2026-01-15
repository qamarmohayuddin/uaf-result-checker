import cheerio from "cheerio";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
    const reg = searchParams.get("reg");

      if (!reg) {
          return Response.json({ error: "Missing registration number" }, { status: 400 });
            }

              try {
                  // Step 1: Load login page
                      const loginRes = await fetch(
                            "http://lms.uaf.edu.pk/login/index.php",
                                  { cache: "no-store" }
                                      );

                                          const cookies = loginRes.headers.get("set-cookie");
                                              const loginHtml = await loginRes.text();

                                                  // Step 2: Extract token
                                                      const tokenMatch = loginHtml.match(/token'\).value='(.*?)'/);
                                                          if (!tokenMatch) throw new Error("Token not found");

                                                              const token = tokenMatch[1];

                                                                  // Step 3: Fetch result
                                                                      const resultRes = await fetch(
                                                                            "http://lms.uaf.edu.pk/course/uaf_student_result.php",
                                                                                  {
                                                                                          method: "POST",
                                                                                                  headers: {
                                                                                                            "Content-Type": "application/x-www-form-urlencoded",
                                                                                                                      Cookie: cookies
                                                                                                                              },
                                                                                                                                      body: new URLSearchParams({
                                                                                                                                                Register: reg,
                                                                                                                                                          token
                                                                                                                                                                  }),
                                                                                                                                                                          cache: "no-store"
                                                                                                                                                                                }
                                                                                                                                                                                    );

                                                                                                                                                                                        const html = await resultRes.text();

                                                                                                                                                                                            return Response.json({
                                                                                                                                                                                                  reg,
                                                                                                                                                                                                        success: true,
                                                                                                                                                                                                              html
                                                                                                                                                                                                                  });

                                                                                                                                                                                                                    } catch (err) {
                                                                                                                                                                                                                        return Response.json({
                                                                                                                                                                                                                              reg,
                                                                                                                                                                                                                                    success: false,
                                                                                                                                                                                                                                          error: err.message
                                                                                                                                                                                                                                              });
                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                }