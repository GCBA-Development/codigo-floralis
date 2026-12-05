"use client";

import * as React from "react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon, Tick02Icon } from "@hugeicons/core-free-icons";

import { cn } from "@/lib/utils";
import { Field, FieldLabel, FieldMessages } from "@/components/ui/field";
import { matchesQuery } from "./select.logic";

type SelectSearch = {
  query: string;
  setQuery: (query: string) => void;
  placeholder: string;
  emptyMessage: string;
};

// Con buscador, `SelectContent` pinta el input y cada `SelectItem` se oculta si su texto no coincide.
const SelectSearchContext = React.createContext<SelectSearch | null>(null);

type SearchProps = {
  /** Muestra un buscador arriba de la lista, para listas largas. */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Texto cuando la búsqueda no encuentra opciones. */
  emptyMessage?: string;
};

function Select<Value, Multiple extends boolean | undefined = false>({
  searchable = false,
  searchPlaceholder = "Buscar...",
  emptyMessage = "Sin resultados",
  onOpenChange,
  highlightItemOnHover,
  ...props
}: SelectPrimitive.Root.Props<Value, Multiple> & SearchProps) {
  const [query, setQuery] = React.useState("");
  const root = (
    <SelectPrimitive.Root
      data-slot="select"
      {...props}
      // Resaltar al pasar el mouse también enfoca la opción: robaría el foco del buscador.
      highlightItemOnHover={searchable ? false : highlightItemOnHover}
      onOpenChange={(open, details) => {
        if (!open) setQuery("");
        onOpenChange?.(open, details);
      }}
    />
  );
  if (!searchable) return root;
  return (
    <SelectSearchContext.Provider value={{ query, setQuery, placeholder: searchPlaceholder, emptyMessage }}>
      {root}
    </SelectSearchContext.Provider>
  );
}

// Teclas que el buscador deja pasar a la lista: navegar, cerrar y salir con Tab. Las demás son texto y se quedan en el
// input (si no, el typeahead del Select las usa para saltar de opción y la barra espaciadora marca la resaltada).
const SEARCH_PASSTHROUGH_KEYS = new Set(["ArrowDown", "ArrowUp", "Escape", "Tab"]);

function SelectSearchInput({ search }: { search: SelectSearch }) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  // El popup se monta al abrir. Se enfoca en el cuadro siguiente para ganarle al foco inicial que pone Base UI.
  React.useEffect(() => {
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <div className="sticky top-0 z-10 -mx-1 bg-popover px-1 pt-1 pb-1">
      <input
        ref={inputRef}
        type="search"
        value={search.query}
        placeholder={search.placeholder}
        aria-label={search.placeholder}
        autoComplete="off"
        onChange={(event) => search.setQuery(event.target.value)}
        onKeyDown={(event) => {
          if (!SEARCH_PASSTHROUGH_KEYS.has(event.key)) event.stopPropagation();
        }}
        className="h-8 w-full rounded-t-md border-0 border-b-2 border-field-border bg-muted/40 px-2.5 text-s6 text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-border"
      />
    </div>
  );
}

function SelectValue({ ...props }: SelectPrimitive.Value.Props) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

type SelectTriggerProps = SelectPrimitive.Trigger.Props & {
  label?: React.ReactNode;
  /** Texto de ayuda debajo del campo. */
  description?: React.ReactNode;
  /** Mensaje de error (string) o solo estado inválido (true). Tiene prioridad sobre `description`. */
  error?: string | boolean;
};

function SelectTrigger({
  className,
  children,
  label,
  description,
  error,
  ...props
}: SelectTriggerProps) {
  const trigger = (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        "flex h-8 w-full items-center justify-between gap-1 rounded-t-md border-0 border-b-2 border-field-border bg-muted/40 bg-clip-padding px-2.5 text-s6 text-foreground outline-none select-none transition-all duration-200 hover:bg-muted/60 focus-visible:border-border data-[popup-open]:border-border data-[popup-open]:bg-muted/60 disabled:pointer-events-none disabled:border-field-border-disabled disabled:bg-transparent disabled:text-muted-foreground disabled:opacity-60 aria-invalid:border-destructive",
        label && "h-11 pt-4.5 pb-1",
        className,
      )}
      {...props}
    >
      <span className="min-w-0 flex-1 truncate text-left">{children}</span>
      <SelectPrimitive.Icon data-slot="select-icon">
        <HugeiconsIcon icon={ArrowDown01Icon} strokeWidth={2} className="size-3.5 shrink-0 text-muted-foreground" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );

  // Sin decoración queda suelto: si lo envuelve un `FormField`, ese `Field` lo asocia.
  if (!label && !description && !error) return trigger;

  return (
    <Field invalid={Boolean(error)}>
      <div className="relative w-full">
        {trigger}
        {label && (
          // Un <button> no puede ser el destino de un <label> nativo: se renderiza como div y Field vincula por aria-labelledby.
          <FieldLabel inset nativeLabel={false} render={<div />}>
            {label}
          </FieldLabel>
        )}
      </div>
      <FieldMessages description={description} error={error} />
    </Field>
  );
}

function SelectPortal({ ...props }: SelectPrimitive.Portal.Props) {
  return <SelectPrimitive.Portal data-slot="select-portal" {...props} />;
}

function SelectPositioner({
  className,
  side = "bottom",
  sideOffset = 4,
  alignItemWithTrigger = false,
  ...props
}: SelectPrimitive.Positioner.Props) {
  return (
    <SelectPrimitive.Positioner
      data-slot="select-positioner"
      side={side}
      sideOffset={sideOffset}
      alignItemWithTrigger={alignItemWithTrigger}
      className={cn("z-[110] outline-none", className)}
      {...props}
    />
  );
}

function SelectPopup({ className, ...props }: SelectPrimitive.Popup.Props) {
  return (
    <SelectPrimitive.Popup
      data-slot="select-popup"
      className={cn(
        "group/popup max-h-[min(24rem,var(--available-height))] min-w-[var(--anchor-width)] overflow-y-auto rounded-lg border-0 bg-popover bg-clip-padding p-1 text-popover-foreground shadow-lg transition duration-150 ease-in-out data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

function SelectContent({ className, children, ...props }: SelectPrimitive.Popup.Props) {
  const search = React.useContext(SelectSearchContext);
  return (
    <SelectPortal>
      <SelectPositioner>
        <SelectPopup className={cn(search && "pt-0", className)} {...props}>
          {search ? (
            // Con `List`, el listbox es la lista y no el popup: el buscador y el aviso quedan afuera, como pide ARIA.
            <>
              <SelectSearchInput search={search} />
              {/* Sin opciones visibles se oculta: un listbox vacío es un error de accesibilidad. */}
              <SelectPrimitive.List className="[&:not(:has([data-slot=select-item]:not([data-filtered])))]:hidden">
                {children}
              </SelectPrimitive.List>
              <p className="px-2 py-1.5 text-s6 text-muted-foreground group-has-[[data-slot=select-item]:not([data-filtered])]/popup:hidden">
                {search.emptyMessage}
              </p>
            </>
          ) : (
            children
          )}
        </SelectPopup>
      </SelectPositioner>
    </SelectPortal>
  );
}

function SelectItem({ className, children, disabled, ...props }: SelectPrimitive.Item.Props) {
  const search = React.useContext(SelectSearchContext);
  // Se compara con `label` o con el texto del item; si no es texto plano, no se filtra.
  const text = props.label ?? (typeof children === "string" ? children : undefined);
  // La que no coincide se oculta y se deshabilita, pero sigue montada: si se desmontara, Base UI movería el foco a otra
  // opción al cambiar los índices y descartaría los valores elegidos que quedaron ocultos.
  const filtered = search !== null && text !== undefined && !matchesQuery(text, search.query);
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      data-filtered={filtered ? "" : undefined}
      disabled={disabled || filtered}
      className={cn(
        "relative flex cursor-default items-center rounded-sm px-2 py-1.5 text-s6 text-foreground outline-none select-none data-highlighted:bg-muted data-highlighted:text-foreground data-disabled:pointer-events-none data-disabled:opacity-50 data-filtered:hidden",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText data-slot="select-item-text" className="flex-1">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator data-slot="select-item-indicator" className="ml-2 flex items-center">
        <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} className="size-3.5" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

const SELECT_ALL_VALUE = "__select-all__";

type MultiSelectOption = { label: string; value: string };

type MultiSelectProps = Pick<SelectTriggerProps, "label" | "description" | "error" | "className" | "id"> &
  SearchProps & {
    options: readonly MultiSelectOption[];
    value: string[];
    onValueChange: (value: string[]) => void;
    placeholder?: string;
    /** Texto de la opción que marca/desmarca todo. `null` la oculta. */
    selectAllLabel?: string | null;
    disabled?: boolean;
  };

function MultiSelect({
  options,
  value,
  onValueChange,
  placeholder = "Seleccionar...",
  selectAllLabel = "Seleccionar todo",
  disabled,
  searchable = false,
  searchPlaceholder = "Buscar...",
  emptyMessage = "Sin resultados",
  ...triggerProps
}: MultiSelectProps) {
  const isAllSelected = options.length > 0 && value.length === options.length;
  const labelByValue = new Map(options.map((option) => [option.value, option.label]));

  const handleValueChange = (next: string[]) => {
    const real = next.filter((item) => item !== SELECT_ALL_VALUE);
    if (real.length !== value.length) return onValueChange(real);
    // Misma cantidad de opciones reales: lo único que se tocó fue "Seleccionar todo".
    onValueChange(isAllSelected ? [] : options.map((option) => option.value));
  };

  const renderValue = (selected: string[]) => {
    const real = selected.filter((item) => item !== SELECT_ALL_VALUE);
    if (real.length === 0) return <span className="text-muted-foreground">{placeholder}</span>;
    if (real.length === 1) return labelByValue.get(real[0]);
    return `${real.length} seleccionados`;
  };

  return (
    <Select
      multiple
      disabled={disabled}
      value={isAllSelected ? [SELECT_ALL_VALUE, ...value] : value}
      onValueChange={handleValueChange}
      searchable={searchable}
      searchPlaceholder={searchPlaceholder}
      emptyMessage={emptyMessage}
    >
      <SelectTrigger {...triggerProps}>
        <SelectValue>{renderValue}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {selectAllLabel && (
          // `label=""` sólo coincide con la búsqueda vacía: con texto escrito, "todo" sería ambiguo y se oculta.
          <SelectItem value={SELECT_ALL_VALUE} label={searchable ? "" : undefined}>
            {selectAllLabel}
          </SelectItem>
        )}
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export { Select, SelectValue, SelectTrigger, SelectContent, SelectItem, MultiSelect };
export type { MultiSelectOption, MultiSelectProps };
