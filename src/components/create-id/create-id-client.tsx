
'use client';

import { Suspense, useState, useTransition } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { createDigitalId, CreateIdFormValues } from "@/lib/actions";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  idType: z.enum(["passport", "aadhaar"], {
    required_error: "You need to select an ID type.",
  }),
  idNumber: z.string().min(8, {
    message: "ID number must be at least 8 characters.",
  }),
  emergencyContact: z.string().min(5, {
    message: "Emergency contact is required.",
  }),
});


function CreateIdForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const username = searchParams.get('username') || 'Guest';
    const [isPending, startTransition] = useTransition();
    const [isIdCreated, setIsIdCreated] = useState(false);
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            idNumber: "",
            emergencyContact: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        startTransition(async () => {
            try {
                const formData: CreateIdFormValues = {
                    username,
                    ...values,
                };
                await createDigitalId(formData);
                toast({
                  title: "Digital ID Created Successfully!",
                  description: "Your secure ID has been generated.",
                })
                setIsIdCreated(true);
            } catch (error) {
                console.error(error);
                toast({
                  title: "Error",
                  description: "Failed to create Digital ID. Please try again.",
                  variant: "destructive"
                });
            }
        });
    }

    const handleSkip = () => {
        router.push(`/dashboard?username=${encodeURIComponent(username)}`);
    }

    const goToDashboard = () => {
        router.push(`/dashboard?username=${encodeURIComponent(username)}`);
    }

    if(isIdCreated) {
        return (
            <div className="flex flex-col items-center gap-6">
                <Image 
                    src="https://storage.googleapis.com/aegis-app-prompt-gallery/blockchain-id.png"
                    alt="Blockchain ID"
                    width={1280}
                    height={720}
                    className="w-full h-auto rounded-lg shadow-lg border-2 border-primary/50"
                    data-ai-hint="futuristic id card"
                />
                <Button onClick={goToDashboard} className="w-full">Proceed to Dashboard</Button>
            </div>
        )
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                    control={form.control}
                    name="idType"
                    render={({ field }) => (
                        <FormItem className="space-y-3">
                            <FormLabel>ID Type</FormLabel>
                            <FormControl>
                                <RadioGroup
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                    className="flex flex-col space-y-1"
                                >
                                    <FormItem className="flex items-center space-x-3 space-y-0">
                                        <FormControl>
                                            <RadioGroupItem value="passport" />
                                        </FormControl>
                                        <FormLabel className="font-normal">Passport</FormLabel>
                                    </FormItem>
                                    <FormItem className="flex items-center space-x-3 space-y-0">
                                        <FormControl>
                                            <RadioGroupItem value="aadhaar" />
                                        </FormControl>
                                        <FormLabel className="font-normal">Aadhaar</FormLabel>
                                    </FormItem>
                                </RadioGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="idNumber"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>ID Number</FormLabel>
                            <FormControl>
                                <Input placeholder="Enter your ID number" {...field} className="bg-transparent" />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="emergencyContact"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Emergency Contact</FormLabel>
                            <FormControl>
                                <Input placeholder="Enter contact name or number" {...field} className="bg-transparent" />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="flex flex-col gap-2">
                    <Button type="submit" className="w-full" disabled={isPending}>
                        {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Create Digital ID
                    </Button>
                    <Button type="button" variant="link" className="text-muted-foreground" onClick={handleSkip} disabled={isPending}>Skip for now</Button>
                </div>
            </form>
        </Form>
    );
}

export function CreateIdClient() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <CreateIdForm />
        </Suspense>
    )
}
