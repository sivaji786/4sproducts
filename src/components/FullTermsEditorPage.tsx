import { useState } from "react";
import { Header } from "./Header";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { mockTermsAndConditions } from "../data/mockData";
import { TermsAndConditions, TermsSection } from "../types/terms";
import { toast } from "sonner@2.0.3";
import { Plus, Trash2, ChevronUp, ChevronDown, Save, X, Edit2, Eye } from "lucide-react";

interface FullTermsEditorPageProps {
  onBack: () => void;
  onSave: (terms: TermsAndConditions) => void;
  onLogout: () => void;
  onViewPublicSite: () => void;
}

export function FullTermsEditorPage({ onBack, onSave, onLogout }: FullTermsEditorPageProps) {
  const [formData, setFormData] = useState<TermsAndConditions>(mockTermsAndConditions);
  const [editingSection, setEditingSection] = useState<string | null>(null);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  const iconOptions = ["Shield", "FileText", "Scale", "UserCheck", "AlertCircle", "Mail", "Truck"];
  const colorOptions = [
    { value: "red", label: "Red", class: "bg-red-100 text-red-800" },
    { value: "orange", label: "Orange", class: "bg-orange-100 text-orange-800" },
    { value: "blue", label: "Blue", class: "bg-blue-100 text-blue-800" },
    { value: "green", label: "Green", class: "bg-green-100 text-green-800" },
    { value: "yellow", label: "Yellow", class: "bg-yellow-100 text-yellow-800" },
    { value: "purple", label: "Purple", class: "bg-purple-100 text-purple-800" },
    { value: "", label: "Gray (Default)", class: "bg-gray-100 text-gray-800" },
  ];

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const handleBasicChange = (field: keyof TermsAndConditions, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSectionChange = (sectionId: string, field: keyof TermsSection, value: any) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId ? { ...section, [field]: value } : section
      ),
    }));
  };

  const handleContentChange = (sectionId: string, index: number, value: string) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              content: section.content?.map((item, i) => (i === index ? value : item)) || [],
            }
          : section
      ),
    }));
  };

  const addContentItem = (sectionId: string) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? { ...section, content: [...(section.content || []), ""] }
          : section
      ),
    }));
  };

  const removeContentItem = (sectionId: string, index: number) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              content: section.content?.filter((_, i) => i !== index) || [],
            }
          : section
      ),
    }));
  };

  const addSubsection = (sectionId: string) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              subsections: [...(section.subsections || []), { title: "", items: [""] }],
            }
          : section
      ),
    }));
  };

  const removeSubsection = (sectionId: string, subsectionIndex: number) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              subsections: section.subsections?.filter((_, i) => i !== subsectionIndex) || [],
            }
          : section
      ),
    }));
  };

  const handleSubsectionTitleChange = (
    sectionId: string,
    subsectionIndex: number,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              subsections: section.subsections?.map((sub, i) =>
                i === subsectionIndex ? { ...sub, title: value } : sub
              ),
            }
          : section
      ),
    }));
  };

  const handleSubsectionItemChange = (
    sectionId: string,
    subsectionIndex: number,
    itemIndex: number,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              subsections: section.subsections?.map((sub, i) =>
                i === subsectionIndex
                  ? { ...sub, items: sub.items.map((item, j) => (j === itemIndex ? value : item)) }
                  : sub
              ),
            }
          : section
      ),
    }));
  };

  const addSubsectionItem = (sectionId: string, subsectionIndex: number) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              subsections: section.subsections?.map((sub, i) =>
                i === subsectionIndex ? { ...sub, items: [...sub.items, ""] } : sub
              ),
            }
          : section
      ),
    }));
  };

  const removeSubsectionItem = (
    sectionId: string,
    subsectionIndex: number,
    itemIndex: number
  ) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              subsections: section.subsections?.map((sub, i) =>
                i === subsectionIndex
                  ? { ...sub, items: sub.items.filter((_, j) => j !== itemIndex) }
                  : sub
              ),
            }
          : section
      ),
    }));
  };

  const moveSection = (index: number, direction: "up" | "down") => {
    if (
      (direction === "up" && index === 0) ||
      (direction === "down" && index === formData.sections.length - 1)
    ) {
      return;
    }

    const newSections = [...formData.sections];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    [newSections[index], newSections[targetIndex]] = [newSections[targetIndex], newSections[index]];
    setFormData((prev) => ({ ...prev, sections: newSections }));
    toast.success("Section reordered");
  };

  const addNewSection = () => {
    const newSection: TermsSection = {
      id: `section-${Date.now()}`,
      title: "New Section",
      icon: "FileText",
      content: [""],
    };
    setFormData((prev) => ({ ...prev, sections: [...prev.sections, newSection] }));
    setExpandedSections(new Set([...expandedSections, newSection.id]));
    toast.success("New section added");
  };

  const removeSection = (sectionId: string) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.filter((section) => section.id !== sectionId),
    }));
    toast.success("Section removed");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.introduction.trim()) {
      toast.error("Please enter an introduction");
      return;
    }

    if (formData.sections.length === 0) {
      toast.error("At least one section is required");
      return;
    }

    onSave(formData);
    toast.success("Terms and Conditions updated successfully!");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header isAdmin onLogout={onLogout} />

      <main className="flex-1">
        <div className="w-full lg:w-[90%] xl:w-[85%] mx-auto px-4 sm:px-6 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-gray-900">Full Terms Editor</h1>
            <p className="text-gray-600 mt-1">Edit all sections, content, and structure</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information Card */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6 md:p-8">
              <h2 className="text-gray-900 mb-6">Basic Information</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="lastUpdated">Last Updated Date</Label>
                  <Input
                    id="lastUpdated"
                    value={formData.lastUpdated}
                    onChange={(e) => handleBasicChange("lastUpdated", e.target.value)}
                    placeholder="e.g., December 14, 2025"
                  />
                </div>

                <div>
                  <Label htmlFor="introduction">
                    Introduction <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="introduction"
                    value={formData.introduction}
                    onChange={(e) => handleBasicChange("introduction", e.target.value)}
                    placeholder="Enter introduction text"
                    rows={4}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Sections Editor */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-gray-900">Content Sections ({formData.sections.length})</h2>
                <Button type="button" onClick={addNewSection} className="gap-2">
                  <Plus className="w-4 h-4" />
                  Add Section
                </Button>
              </div>

              <div className="space-y-4">
                {formData.sections.map((section, index) => (
                  <div
                    key={section.id}
                    className="border border-gray-200 rounded-lg overflow-hidden"
                  >
                    {/* Section Header */}
                    <div className="bg-gray-50 px-4 py-3 flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <button
                          type="button"
                          onClick={() => toggleSection(section.id)}
                          className="text-gray-700 hover:text-gray-900"
                        >
                          {expandedSections.has(section.id) ? (
                            <ChevronDown className="w-5 h-5" />
                          ) : (
                            <ChevronUp className="w-5 h-5" />
                          )}
                        </button>
                        <span className="text-gray-900">{section.title}</span>
                        {section.colorScheme && (
                          <span
                            className={`px-2 py-0.5 rounded text-xs ${
                              colorOptions.find((c) => c.value === section.colorScheme)?.class
                            }`}
                          >
                            {section.colorScheme}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => moveSection(index, "up")}
                          disabled={index === 0}
                        >
                          <ChevronUp className="w-4 h-4" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => moveSection(index, "down")}
                          disabled={index === formData.sections.length - 1}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setEditingSection(editingSection === section.id ? null : section.id)
                          }
                        >
                          {editingSection === section.id ? (
                            <Eye className="w-4 h-4" />
                          ) : (
                            <Edit2 className="w-4 h-4" />
                          )}
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeSection(section.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Section Content (Expanded) */}
                    {expandedSections.has(section.id) && (
                      <div className="p-4 space-y-4 bg-white">
                        {/* Section Basic Fields */}
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <Label>Section Title</Label>
                            <Input
                              value={section.title}
                              onChange={(e) =>
                                handleSectionChange(section.id, "title", e.target.value)
                              }
                              placeholder="Enter section title"
                            />
                          </div>
                          <div>
                            <Label>Icon</Label>
                            <select
                              value={section.icon}
                              onChange={(e) =>
                                handleSectionChange(section.id, "icon", e.target.value)
                              }
                              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                            >
                              {iconOptions.map((icon) => (
                                <option key={icon} value={icon}>
                                  {icon}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <Label>Color Scheme</Label>
                          <select
                            value={section.colorScheme || ""}
                            onChange={(e) =>
                              handleSectionChange(section.id, "colorScheme", e.target.value)
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                          >
                            {colorOptions.map((color) => (
                              <option key={color.value} value={color.value}>
                                {color.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Content Items */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <Label>Content Paragraphs</Label>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => addContentItem(section.id)}
                            >
                              <Plus className="w-3 h-3 mr-1" />
                              Add Paragraph
                            </Button>
                          </div>
                          {section.content?.map((item, contentIndex) => (
                            <div key={contentIndex} className="flex gap-2 mb-2">
                              <Textarea
                                value={item}
                                onChange={(e) =>
                                  handleContentChange(section.id, contentIndex, e.target.value)
                                }
                                placeholder="Enter content paragraph"
                                rows={2}
                                className="flex-1"
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeContentItem(section.id, contentIndex)}
                                className="text-red-600"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          ))}
                        </div>

                        {/* Subsections */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <Label>Subsections</Label>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => addSubsection(section.id)}
                            >
                              <Plus className="w-3 h-3 mr-1" />
                              Add Subsection
                            </Button>
                          </div>
                          {section.subsections?.map((subsection, subsectionIndex) => (
                            <div
                              key={subsectionIndex}
                              className="border border-gray-200 rounded p-3 mb-3 bg-gray-50"
                            >
                              <div className="flex items-center justify-between mb-2">
                                <Input
                                  value={subsection.title}
                                  onChange={(e) =>
                                    handleSubsectionTitleChange(
                                      section.id,
                                      subsectionIndex,
                                      e.target.value
                                    )
                                  }
                                  placeholder="Subsection title"
                                  className="flex-1 mr-2"
                                />
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeSubsection(section.id, subsectionIndex)}
                                  className="text-red-600"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <Label className="text-xs">Bullet Points</Label>
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => addSubsectionItem(section.id, subsectionIndex)}
                                  >
                                    <Plus className="w-3 h-3" />
                                  </Button>
                                </div>
                                {subsection.items.map((item, itemIndex) => (
                                  <div key={itemIndex} className="flex gap-2">
                                    <Input
                                      value={item}
                                      onChange={(e) =>
                                        handleSubsectionItemChange(
                                          section.id,
                                          subsectionIndex,
                                          itemIndex,
                                          e.target.value
                                        )
                                      }
                                      placeholder="Bullet point"
                                      className="flex-1 text-sm"
                                    />
                                    <Button
                                      type="button"
                                      variant="ghost"
                                      size="sm"
                                      onClick={() =>
                                        removeSubsectionItem(section.id, subsectionIndex, itemIndex)
                                      }
                                      className="text-red-600"
                                    >
                                      <X className="w-3 h-3" />
                                    </Button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Content Card */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6 md:p-8">
              <h2 className="text-gray-900 mb-6">Footer Content</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="acceptanceStatement">
                    Acceptance Statement <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="acceptanceStatement"
                    value={formData.acceptanceStatement}
                    onChange={(e) => handleBasicChange("acceptanceStatement", e.target.value)}
                    placeholder="Enter acceptance statement"
                    rows={3}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="closingNote">Closing Note</Label>
                  <Textarea
                    id="closingNote"
                    value={formData.closingNote}
                    onChange={(e) => handleBasicChange("closingNote", e.target.value)}
                    placeholder="Enter closing note"
                    rows={2}
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 sticky bottom-4 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
              <Button type="submit" className="bg-[#103021] hover:bg-[#1a4a32] text-white gap-2">
                <Save className="w-4 h-4" />
                Save All Changes
              </Button>
              <Button type="button" variant="outline" onClick={onBack}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
