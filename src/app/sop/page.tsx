"use client";

import { useState } from "react";
import { Copy, FileText, Check } from "lucide-react";
import { generateSOP } from "@/actions/sop";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorBanner } from "@/components/shared/error-banner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function SOPPage() {
  const [studentName, setStudentName] = useState("");
  const [degree, setDegree] = useState("Master of Science in Computer Science");
  const [cgpa, setCgpa] = useState("3.6");
  const [projects, setProjects] = useState("");
  const [skills, setSkills] = useState("Python, PyTorch, research");
  const [interests, setInterests] = useState("machine learning, NLP");
  const [university, setUniversity] = useState("Tsinghua University");
  const [country, setCountry] = useState("China");
  const [sop, setSop] = useState("");
  const [meta, setMeta] = useState<{ words: number; model: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleGenerate() {
    setLoading(true);
    setError("");
    try {
      const res = await generateSOP({
        student_name: studentName,
        degree,
        cgpa: parseFloat(cgpa),
        projects: projects.split("\n").filter(Boolean),
        skills: skills.split(",").map((s) => s.trim()).filter(Boolean),
        research_interests: interests.split(",").map((s) => s.trim()).filter(Boolean),
        target_university: university,
        target_country: country,
      });
      setSop(res.statement_of_purpose);
      setMeta({ words: res.word_count, model: res.model_used });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Generation failed");
    } finally {
      setLoading(false);
    }
  }

  async function copySop() {
    await navigator.clipboard.writeText(sop);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="py-10">
      <PageHeader
        title="SOP Generator"
        description="Craft a professional Statement of Purpose with OpenAI — or a polished template fallback."
      />

      <ErrorBanner message={error} />

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Applicant details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Full name</Label>
              <Input value={studentName} onChange={(e) => setStudentName(e.target.value)} className="mt-1.5" />
            </div>
            <div>
              <Label>Target degree</Label>
              <Input value={degree} onChange={(e) => setDegree(e.target.value)} className="mt-1.5" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>CGPA</Label>
                <Input value={cgpa} onChange={(e) => setCgpa(e.target.value)} type="number" step="0.1" className="mt-1.5" />
              </div>
              <div>
                <Label>Country</Label>
                <Input value={country} onChange={(e) => setCountry(e.target.value)} className="mt-1.5" />
              </div>
            </div>
            <div>
              <Label>Target university</Label>
              <Input value={university} onChange={(e) => setUniversity(e.target.value)} className="mt-1.5" />
            </div>
            <div>
              <Label>Projects (one per line)</Label>
              <Textarea value={projects} onChange={(e) => setProjects(e.target.value)} rows={3} className="mt-1.5" />
            </div>
            <div>
              <Label>Skills</Label>
              <Input value={skills} onChange={(e) => setSkills(e.target.value)} className="mt-1.5" />
            </div>
            <div>
              <Label>Research interests</Label>
              <Input value={interests} onChange={(e) => setInterests(e.target.value)} className="mt-1.5" />
            </div>
            <Button variant="gradient" className="w-full" onClick={handleGenerate} disabled={loading || !studentName}>
              {loading ? "Generating..." : "Generate SOP"}
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <FileText className="h-4 w-4" />
              Statement of Purpose
            </CardTitle>
            {meta && (
              <div className="flex items-center gap-2">
                <Badge>{meta.words} words</Badge>
                <Badge variant="outline">{meta.model}</Badge>
                {sop && (
                  <Button variant="ghost" size="icon" onClick={copySop}>
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                )}
              </div>
            )}
          </CardHeader>
          <CardContent className="flex-1">
            {sop ? (
              <div className="prose prose-sm max-w-none whitespace-pre-wrap rounded-lg bg-muted/40 p-4 text-sm leading-relaxed dark:prose-invert">
                {sop}
              </div>
            ) : (
              <p className="py-12 text-center text-muted-foreground">
                Your generated SOP will appear here.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
