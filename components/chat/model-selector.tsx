"use client";

import Image from "next/image";
import { Hammer, Brain, Search } from "lucide-react";
import { useState, useMemo, useRef, useEffect } from "react";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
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
	const searchInputRef = useRef<HTMLInputElement>(null);
	const models: Model[] = modelsData.models;
	const organizationIcons = modelsData.organization_icons;

	const filteredModels = useMemo(() => {
		if (!searchQuery) return models;
		return models.filter(
			(model) =>
				model.model_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
				model.organisation.toLowerCase().includes(searchQuery.toLowerCase())
		);
	}, [models, searchQuery]);

	const selectedModelData = models.find((m) => m.id === selectedModel);

	useEffect(() => {
		if (searchInputRef.current) {
			const timer = setTimeout(() => {
				searchInputRef.current?.focus();
			}, 0);
			return () => clearTimeout(timer);
		}
	}, [filteredModels]);

	return (
		<Select value={selectedModel} onValueChange={onModelChange}>
			<SelectTrigger className="w-[320px]">
				<SelectValue placeholder="Select a model">
					{selectedModelData && (
						<div className="flex items-center gap-2">
							<span className="truncate">{selectedModelData.model_name}</span>
							<div className="flex gap-1 ml-auto">
								{selectedModelData.tool_calling && (
									<Hammer className="w-3 h-3 text-muted-foreground" />
								)}
								{selectedModelData.thinking && (
									<Brain className="w-3 h-3 text-muted-foreground" />
								)}
							</div>
						</div>
					)}
				</SelectValue>
			</SelectTrigger>
			<SelectContent className="w-[400px]">
				<div className="p-2">
					<div className="relative">
						<Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
						<Input
							ref={searchInputRef}
							placeholder="Search models..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="pl-8"
							autoFocus
							onKeyDown={(e) => e.stopPropagation()}
							onMouseDown={(e) => e.stopPropagation()}
							onClick={(e) => e.stopPropagation()}
						/>
					</div>
				</div>
				<div className="max-h-[300px] overflow-y-auto">
					{filteredModels.map((model) => (
						<SelectItem key={model.id} value={model.id} className="cursor-pointer p-3">
							<div className="flex items-center justify-between w-full">
								<div className="flex items-center gap-2">
									<div className="flex flex-col">
										<span className="text-sm font-medium">{model.model_name}</span>
										<span className="text-xs text-muted-foreground">
											{model.organisation}
										</span>
									</div>
								</div>
								<div className="flex gap-1 ml-2">
									{model.tool_calling && (
										<Badge variant="secondary" className="text-xs px-1 py-0.5 flex items-center gap-1">
											<Hammer className="w-3 h-3 hover:text-foreground transition-colors" />
										</Badge>
									)}
									{model.thinking && (
										<Badge variant="outline" className="text-xs px-1 py-0.5 flex items-center gap-1">
											<Brain className="w-3 h-3 hover:text-foreground transition-colors" />
										</Badge>
									)}
								</div>
							</div>
						</SelectItem>
					))}
				</div>
				{filteredModels.length === 0 && (
					<div className="text-center text-muted-foreground py-8">
						No models found matching "{searchQuery}"
					</div>
				)}
			</SelectContent>
		</Select>
	);
}
