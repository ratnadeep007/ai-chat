"use client";

import Image from "next/image";
import { Hammer, Brain, Search, X, ChevronDown } from "lucide-react";
import { useState, useMemo, useRef, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import modelsData from "@/data/models.json";

interface Model {
	id: string;
	organisation: string;
	model_name: string;
	tool_calling: boolean;
	thinking: boolean;
}

interface ModelSelectorProps {
	selectedModel: string;
	onModelChange: (modelId: string) => void;
}

export function ModelSelector({
	selectedModel,
	onModelChange,
}: ModelSelectorProps) {
	const [searchQuery, setSearchQuery] = useState("");
	const [isModalOpen, setIsModalOpen] = useState(false);
	const searchInputRef = useRef<HTMLInputElement>(null);
	const models: Model[] = modelsData.models;
	const organizationIcons = modelsData.organization_icons;

	const filteredModels = useMemo(() => {
		if (!searchQuery) return models;
		return models.filter(
			(model) =>
				model.model_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
				model.organisation.toLowerCase().includes(searchQuery.toLowerCase()),
		);
	}, [models, searchQuery]);

	const selectedModelData = models.find((m) => m.id === selectedModel);

	useEffect(() => {
		if (isModalOpen && searchInputRef.current) {
			const timer = setTimeout(() => {
				searchInputRef.current?.focus();
			}, 100);
			return () => clearTimeout(timer);
		}
	}, [isModalOpen, filteredModels]);

	useEffect(() => {
		if (isModalOpen) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "unset";
		}
		return () => {
			document.body.style.overflow = "unset";
		};
	}, [isModalOpen]);

	const handleSelectModel = (modelId: string) => {
		onModelChange(modelId);
		setIsModalOpen(false);
		setSearchQuery("");
	};

	return (
		<>
			{/* Trigger Button */}
			<button
				onClick={() => setIsModalOpen(true)}
				className="flex h-full items-center gap-2 px-3 py-2 border border-input rounded-md bg-background hover:bg-accent hover:text-accent-foreground transition-colors w-[200px] cursor-pointer"
			>
				{selectedModelData && (
					<>
						<Image
							src={
								organizationIcons[
									selectedModelData.organisation as keyof typeof organizationIcons
								]
							}
							alt={selectedModelData.organisation}
							width={20}
							height={20}
							className="rounded flex-shrink-0"
						/>
						<span className="truncate text-sm">
							{selectedModelData.model_name}
						</span>
						<div className="flex gap-1 ml-auto">
							{selectedModelData.tool_calling && (
								<Hammer className="w-3 h-3 text-muted-foreground" />
							)}
							{selectedModelData.thinking && (
								<Brain className="w-3 h-3 text-muted-foreground" />
							)}
						</div>
					</>
				)}
				{!selectedModelData && (
					<span className="text-muted-foreground text-sm">Select a model</span>
				)}
				<ChevronDown className="w-4 h-4 ml-2" />
			</button>

			{/* Modal */}
			{isModalOpen && (
				<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
					<div className="bg-background rounded-lg shadow-lg w-full max-w-4xl max-h-[90vh] overflow-hidden">
						{/* Modal Header */}
						<div className="flex items-center justify-between p-6 border-b">
							<h2 className="text-lg font-semibold">Select a Model</h2>
							<button
								onClick={() => setIsModalOpen(false)}
								className="p-1 hover:bg-accent rounded-md transition-colors"
							>
								<X className="w-5 h-5" />
							</button>
						</div>

						{/* Search */}
						<div className="p-6 border-b">
							<div className="relative">
								<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
								<Input
									ref={searchInputRef}
									placeholder="Search models..."
									value={searchQuery}
									onChange={(e) => setSearchQuery(e.target.value)}
									className="pl-10"
								/>
							</div>
						</div>

						{/* Models Grid */}
						<div className="p-6 overflow-y-auto max-h-[60vh]">
							{filteredModels.length === 0 ? (
								<div className="text-center text-muted-foreground py-12">
									No models found matching &quot;{searchQuery}&quot;
								</div>
							) : (
								<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
									{filteredModels.map((model) => (
										<button
											key={model.id}
											onClick={() => handleSelectModel(model.id)}
											className={`p-4 border rounded-lg text-left hover:bg-accent hover:border-accent-foreground/20 transition-colors cursor-pointer ${
												selectedModel === model.id
													? "bg-accent border-accent-foreground/50"
													: "border-border"
											}`}
										>
											<div className="space-y-3">
												{/* Organization Icon & Model Info */}
												<div className="flex items-start gap-3">
													<Image
														src={
															organizationIcons[
																model.organisation as keyof typeof organizationIcons
															]
														}
														alt={model.organisation}
														width={model.organisation === "Google" ? 32 : 50}
														height={model.organisation === "Google" ? 32 : 50}
														className="rounded flex-shrink-0"
													/>
													<div className="flex-1 min-w-0">
														<h3 className="font-medium text-sm mb-1">
															{model.model_name}
														</h3>
														<p className="text-xs text-muted-foreground">
															{model.organisation}
														</p>
													</div>
												</div>

												{/* Capabilities */}
												<div className="flex gap-2">
													{model.tool_calling && (
														<Badge
															variant="secondary"
															className="text-xs px-2 py-1 flex items-center gap-1"
														>
															<Hammer className="w-3 h-3" />
															Tools
														</Badge>
													)}
													{model.thinking && (
														<Badge
															variant="outline"
															className="text-xs px-2 py-1 flex items-center gap-1"
														>
															<Brain className="w-3 h-3" />
															Thinking
														</Badge>
													)}
												</div>
											</div>
										</button>
									))}
								</div>
							)}
						</div>
					</div>
				</div>
			)}
		</>
	);
}
