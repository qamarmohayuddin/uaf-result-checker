"use client";
import { useState } from "react";

export default function Home() {
  const [reg, setReg] = useState("");
    const [output, setOutput] = useState("");

      async function checkResult() {
          setOutput("Fetching...");
              const res = await fetch(`/api/result?reg=${reg}`);
                  const data = await res.json();
                      setOutput(JSON.stringify(data, null, 2));
                        }

                          return (
                              <main style={{ padding: 20 }}>
                                    <h1>UAF Result Checker</h1>

                                          <input
                                                  placeholder="2023-ag-4170"
                                                          value={reg}
                                                                  onChange={e => setReg(e.target.value)}
                                                                        />

                                                                              <br /><br />
                                                                                    <button onClick={checkResult}>Check</button>

                                                                                          <pre style={{ whiteSpace: "pre-wrap" }}>{output}</pre>
                                                                                              </main>
                                                                                                );
                                                                                                }