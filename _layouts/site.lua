local str = pandoc.utils.stringify

function Link(link)
  if link.target:match("^https?://") then
    link.attributes.target = "_blank"
    link.attributes.rel = "noopener"
    return link
  end
end

-- Read only the YAML of published entries, keeping related links in date order.
local function entries(section)
  local root = pandoc.path.join({quarto.project.directory, section})
  local list = {}
  for _, folder in ipairs(pandoc.system.list_directory(root)) do
    local file = io.open(pandoc.path.join({root, folder, "index.qmd"}))
    if file then
      local header = file:read("*a"):match("^(%-%-%-.-\n%-%-%-)")
      file:close()
      if header then
        local entry = pandoc.read(header .. "\n", "markdown").meta
        if entry.date and not entry.draft then
          entry.url = "/" .. section .. "/" .. folder .. "/"
          table.insert(list, entry)
        end
      end
    end
  end
  table.sort(list, function(a, b)
    if str(a.date) == str(b.date) then return a.url < b.url end
    return str(a.date) > str(b.date)
  end)
  return list
end

local function topic_links(meta, kind)
  local links = pandoc.MetaList({})
  for _, name in ipairs(meta[kind] or {}) do
    local slug = str(name):lower():gsub("%s+", "-")
    table.insert(links, {label = name, url = "/" .. kind .. "/" .. slug .. "/"})
  end
  return links
end

function Pandoc(doc)
  local m = doc.meta
  m.year = os.date("%Y")
  local path = pandoc.path.make_relative(quarto.doc.input_file, quarto.project.directory)
  local current = path:match("^([^/]+)/")
  if current and m.date then
    m["section-url"] = "/" .. current .. "/"
    local index = io.open(pandoc.path.join({quarto.project.directory, current, "index.qmd"}))
    if index then
      m["section-name"] = pandoc.read(index:read("*a"), "markdown").meta.title
      index:close()
    end
  end

  local url = "/" .. path:gsub("index.qmd$", "")
  if m.topic and path:match("/.+/index.qmd$") then
    m.matches = pandoc.MetaList({})
    for _, entry in ipairs(entries("project")) do
      for _, link in ipairs(topic_links(entry, current)) do
        if link.url == url then table.insert(m.matches, entry) end
      end
    end
  elseif m.date and not m.archive then
    -- Count the entry itself, excluding Quarto's injected metadata and wrappers.
    local source = assert(io.open(quarto.doc.input_file))
    local article = pandoc.read(source:read("*a"), "markdown")
    source:close()
    local words = select(2, pandoc.write(article, "plain"):gsub("%S+", ""))
    m.words = tostring(words)
    m.minutes = tostring(math.max(1, math.ceil(words / 213)))
    m.categorylinks = topic_links(m, "categories")
    m.taglinks = topic_links(m, "tags")
    local list = entries(current)
    m.related = pandoc.MetaList({})
    for i, entry in ipairs(list) do
      if entry.url == url then
        m.newer, m.older = list[i-1], list[i+1]
      elseif #m.related < 3 then
        table.insert(m.related, entry)
      end
    end
  end
  return doc
end
